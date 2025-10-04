const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const Idea = require('../models/Idea');
const app = require('../app');

let mongoServer;

// Setup in-memory MongoDB for testing
beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

// Clean up after tests
afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

// Clear database between tests
beforeEach(async () => {
  await Idea.deleteMany({});
});

describe('Idea API Endpoints', () => {
  // Test GET /api/ideas
  test('GET /api/ideas should return all ideas', async () => {
    // Create test ideas
    await Idea.create([
      { title: 'Test Idea 1', description: 'Description 1', upvotes: 5 },
      { title: 'Test Idea 2', description: 'Description 2', upvotes: 10 }
    ]);

    const response = await request(app).get('/api/ideas');
    
    expect(response.status).toBe(200);
    expect(response.body.length).toBe(2);
    expect(response.body[0].title).toBe('Test Idea 1');
    expect(response.body[1].title).toBe('Test Idea 2');
  });

  // Test POST /api/ideas
  test('POST /api/ideas should create a new idea', async () => {
    const newIdea = {
      title: 'New Test Idea',
      description: 'New Description'
    };

    const response = await request(app)
      .post('/api/ideas')
      .send(newIdea);
    
    expect(response.status).toBe(201);
    expect(response.body.title).toBe('New Test Idea');
    expect(response.body.description).toBe('New Description');
    expect(response.body.upvotes).toBe(0);

    // Verify it was saved to the database
    const ideas = await Idea.find();
    expect(ideas.length).toBe(1);
    expect(ideas[0].title).toBe('New Test Idea');
  });

  // Test PUT /api/ideas/:id/upvote
  test('PUT /api/ideas/:id/upvote should increase upvote count', async () => {
    // Create a test idea
    const idea = await Idea.create({
      title: 'Upvote Test',
      description: 'Testing upvotes',
      upvotes: 5
    });

    const response = await request(app)
      .put(`/api/ideas/${idea._id}/upvote`);
    
    expect(response.status).toBe(200);
    expect(response.body.upvotes).toBe(6);

    // Verify it was updated in the database
    const updatedIdea = await Idea.findById(idea._id);
    expect(updatedIdea.upvotes).toBe(6);
  });

  // Test rate limiting
  test('Rate limiting should work correctly', async () => {
    const newIdea = {
      title: 'Rate Limited Idea',
      description: 'Testing rate limiting'
    };

    // Make multiple requests in quick succession
    const promises = [];
    for (let i = 0; i < 10; i++) {
      promises.push(
        request(app)
          .post('/api/ideas')
          .send(newIdea)
      );
    }

    const responses = await Promise.all(promises);
    
    // At least one of the later requests should be rate limited (429)
    const hasRateLimitResponse = responses.some(res => res.status === 429);
    expect(hasRateLimitResponse).toBe(true);
  });

  // Test invalid input
  test('POST /api/ideas should return 400 for invalid input', async () => {
    // Missing required fields
    const invalidIdea = {
      description: 'Missing title'
    };

    const response = await request(app)
      .post('/api/ideas')
      .send(invalidIdea);
    
    expect(response.status).toBe(400);
  });
});