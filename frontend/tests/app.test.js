import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ThemeProvider } from 'next-themes';
import App from '../pages/app';

// Mock the fetch function
global.fetch = jest.fn();

// Helper to setup mock responses
const setupFetchMock = (status, data) => {
  global.fetch.mockResolvedValueOnce({
    ok: status === 200,
    status,
    json: async () => data,
  });
};

describe('App Component', () => {
  beforeEach(() => {
    global.fetch.mockClear();
  });

  test('renders the application with initial UI elements', async () => {
    // Mock the initial ideas fetch
    setupFetchMock(200, [
      { _id: '1', title: 'Test Idea', description: 'This is a test idea', upvotes: 5 }
    ]);

    render(
      <ThemeProvider attribute="class" defaultTheme="system">
        <App />
      </ThemeProvider>
    );

    // Check for main UI elements
    expect(screen.getByText('Idea Board')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter your idea title')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Describe your idea')).toBeInTheDocument();
    expect(screen.getByText('Submit')).toBeInTheDocument();

    // Wait for ideas to load
    await waitFor(() => {
      expect(screen.getByText('Test Idea')).toBeInTheDocument();
      expect(screen.getByText('This is a test idea')).toBeInTheDocument();
      expect(screen.getByText('5')).toBeInTheDocument();
    });
  });

  test('dark mode toggle works correctly', async () => {
    // Mock the initial ideas fetch
    setupFetchMock(200, []);

    render(
      <ThemeProvider attribute="class" defaultTheme="light">
        <App />
      </ThemeProvider>
    );

    // Check initial theme
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    // Click the dark mode toggle
    const darkModeToggle = screen.getByRole('button', { name: /toggle dark mode/i });
    fireEvent.click(darkModeToggle);

    // Check if theme changed to dark
    await waitFor(() => {
      expect(document.documentElement.classList.contains('dark')).toBe(true);
    });

    // Click again to toggle back to light
    fireEvent.click(darkModeToggle);

    // Check if theme changed back to light
    await waitFor(() => {
      expect(document.documentElement.classList.contains('dark')).toBe(false);
    });
  });

  test('submitting a new idea works correctly', async () => {
    // Mock the initial ideas fetch and post request
    setupFetchMock(200, []);
    setupFetchMock(201, { _id: '2', title: 'New Idea', description: 'A brand new idea', upvotes: 0 });
    setupFetchMock(200, [
      { _id: '2', title: 'New Idea', description: 'A brand new idea', upvotes: 0 }
    ]);

    render(
      <ThemeProvider attribute="class" defaultTheme="system">
        <App />
      </ThemeProvider>
    );

    // Fill out the form
    const titleInput = screen.getByPlaceholderText('Enter your idea title');
    const descriptionInput = screen.getByPlaceholderText('Describe your idea');
    const submitButton = screen.getByText('Submit');

    fireEvent.change(titleInput, { target: { value: 'New Idea' } });
    fireEvent.change(descriptionInput, { target: { value: 'A brand new idea' } });
    fireEvent.click(submitButton);

    // Check if the new idea appears
    await waitFor(() => {
      expect(screen.getByText('New Idea')).toBeInTheDocument();
      expect(screen.getByText('A brand new idea')).toBeInTheDocument();
    });

    // Check if form was reset
    expect(titleInput.value).toBe('');
    expect(descriptionInput.value).toBe('');
  });

  test('upvoting an idea works correctly', async () => {
    // Mock the initial ideas fetch and upvote request
    setupFetchMock(200, [
      { _id: '3', title: 'Upvote Test', description: 'Test upvoting', upvotes: 10 }
    ]);
    setupFetchMock(200, { _id: '3', title: 'Upvote Test', description: 'Test upvoting', upvotes: 11 });
    setupFetchMock(200, [
      { _id: '3', title: 'Upvote Test', description: 'Test upvoting', upvotes: 11 }
    ]);

    render(
      <ThemeProvider attribute="class" defaultTheme="system">
        <App />
      </ThemeProvider>
    );

    // Wait for ideas to load
    await waitFor(() => {
      expect(screen.getByText('Upvote Test')).toBeInTheDocument();
    });

    // Find and click the upvote button
    const upvoteButton = screen.getByText('10');
    fireEvent.click(upvoteButton);

    // Check if upvote count increased
    await waitFor(() => {
      expect(screen.getByText('11')).toBeInTheDocument();
    });
  });

  test('handles rate limiting correctly', async () => {
    // Mock the initial ideas fetch
    setupFetchMock(200, []);
    
    // Mock a rate limit error
    setupFetchMock(429, { message: 'Too many requests, please try again later' });

    render(
      <ThemeProvider attribute="class" defaultTheme="system">
        <App />
      </ThemeProvider>
    );

    // Fill out the form
    const titleInput = screen.getByPlaceholderText('Enter your idea title');
    const descriptionInput = screen.getByPlaceholderText('Describe your idea');
    const submitButton = screen.getByText('Submit');

    fireEvent.change(titleInput, { target: { value: 'Rate Limited Idea' } });
    fireEvent.change(descriptionInput, { target: { value: 'This should be rate limited' } });
    fireEvent.click(submitButton);

    // Check for rate limit error message
    await waitFor(() => {
      expect(screen.getByText('Too many requests, please try again later')).toBeInTheDocument();
    });
  });
});