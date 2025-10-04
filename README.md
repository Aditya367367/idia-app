# Idea Board Application

A modern web application featuring a marketing landing page and an interactive "Idea Board" mini-app where users can submit and upvote ideas.

## Project Overview

This project consists of two main parts:

1. **Marketing Landing Page**: A responsive single-page marketing site with a hero section, features section, and call-to-action button.
2. **Idea Board Mini-App**: A real-time, anonymous idea board where users can:
   - Submit ideas (max 280 characters)
   - View all submitted ideas
   - Upvote ideas they like

## Tech Stack

### Frontend
- **Framework**: Next.js (React)
- **Styling**: Tailwind CSS
- **State Management**: React Hooks

### Backend
- **Framework**: Express.js (Node.js)
- **API**: RESTful API

### Database
- **Primary Database**: MongoDB
- **Caching**: Redis

### Containerization
- Docker with docker-compose for local development and deployment

## Architecture Choices

- **Caching Strategy**: Redis is used to cache API responses for 30 seconds to reduce database load
- **Rate Limiting**: Implemented on the backend to prevent abuse
- **Real-time Updates**: Polling mechanism (every 10 seconds) to keep the idea board up-to-date
- **Optimistic UI Updates**: Immediate feedback for upvotes with fallback on failure

## Running the Application Locally

### Prerequisites
- Docker and Docker Compose installed on your machine

### Steps to Run

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd idea-board-app
   ```

2. Start the application using Docker Compose:
   ```bash
   docker-compose up
   ```

3. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

### Services

The application consists of the following services:

- **MongoDB**: Database for storing ideas
- **Redis**: Caching and rate limiting
- **Backend**: Express.js API server
- **Worker**: Background processing service
- **Frontend**: Next.js web application

## API Endpoints

### Ideas API

#### Get All Ideas
- **URL**: `/api/ideas`
- **Method**: `GET`
- **Description**: Retrieves all ideas with their upvote counts
- **Response**: 
  ```json
  {
    "success": true,
    "data": [
      {
        "_id": "idea-id",
        "text": "Idea text",
        "upvotes": 5,
        "createdAt": "2023-01-01T00:00:00.000Z",
        "updatedAt": "2023-01-01T00:00:00.000Z"
      }
    ]
  }
  ```

#### Get Single Idea
- **URL**: `/api/ideas/:id`
- **Method**: `GET`
- **Description**: Retrieves a single idea by ID
- **Response**: 
  ```json
  {
    "success": true,
    "data": {
      "_id": "idea-id",
      "text": "Idea text",
      "upvotes": 5,
      "createdAt": "2023-01-01T00:00:00.000Z",
      "updatedAt": "2023-01-01T00:00:00.000Z"
    }
  }
  ```

#### Create Idea
- **URL**: `/api/ideas`
- **Method**: `POST`
- **Body**: 
  ```json
  {
    "text": "New idea text"
  }
  ```
- **Description**: Creates a new idea
- **Validation**: Text is required and limited to 280 characters
- **Response**: 
  ```json
  {
    "success": true,
    "data": {
      "_id": "new-idea-id",
      "text": "New idea text",
      "upvotes": 0,
      "createdAt": "2023-01-01T00:00:00.000Z",
      "updatedAt": "2023-01-01T00:00:00.000Z"
    }
  }
  ```

#### Upvote Idea
- **URL**: `/api/ideas/:id/upvote`
- **Method**: `POST`
- **Description**: Increments the upvote count for a specific idea
- **Response**: 
  ```json
  {
    "success": true,
    "data": {
      "_id": "idea-id",
      "text": "Idea text",
      "upvotes": 6,
      "createdAt": "2023-01-01T00:00:00.000Z",
      "updatedAt": "2023-01-01T00:00:00.000Z"
    }
  }
  ```

## Project Structure

```
idea-board-app/
├── backend/                # Backend API server
│   ├── controllers/        # API controllers
│   ├── models/             # Database models
│   ├── routes/             # API routes
│   ├── Dockerfile          # Backend Docker configuration
│   ├── package.json        # Backend dependencies
│   └── server.js           # Main server file
├── frontend/               # Frontend Next.js application
│   ├── pages/              # Next.js pages
│   │   ├── index.js        # Landing page
│   │   └── app.js          # Idea Board mini-app
│   ├── styles/             # CSS styles
│   ├── Dockerfile          # Frontend Docker configuration
│   └── package.json        # Frontend dependencies
├── docker-compose.yml      # Docker Compose configuration
└── README.md               # Project documentation
```

## Development Notes

- The application uses MongoDB for data persistence and Redis for caching
- The backend implements rate limiting to prevent abuse
- The frontend uses polling to update the idea board every 10 seconds
- Docker Compose is configured to start all services with proper dependencies

## Trade-offs and Considerations

- **Polling vs WebSockets**: Polling was chosen for simplicity, but WebSockets would be more efficient for a production application with many users
- **MongoDB vs PostgreSQL**: MongoDB was chosen for rapid development, but a relational database might be better for complex data relationships
- **Docker Alpine Images**: Alpine-based images are used to reduce container size and improve security