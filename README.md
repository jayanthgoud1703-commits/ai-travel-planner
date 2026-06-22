# AI Travel Planner

## Project Overview

AI Travel Planner is a full-stack web application that generates personalized travel itineraries using Generative AI. Users can register, log in securely, create trips based on their travel preferences, and receive AI-generated day-by-day travel plans.

The application provides:

* User authentication and authorization
* Personalized travel dashboards
* AI-generated itineraries
* Budget estimation
* Hotel recommendations
* Packing list generation
* Trip management and modification

The application supports multiple users with strict data isolation, ensuring users can access only their own travel data.

---

## Tech Stack

### Frontend

* Next.js
* Tailwind CSS
* Axios

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas

### Authentication

* JWT (JSON Web Token)

### AI Integration

* Google Gemini API

### Deployment

* Vercel (Frontend)
* Render (Backend)

### Why this stack?

* Next.js provides fast rendering and routing.
* Express offers a lightweight and scalable backend.
* MongoDB provides flexible document storage.
* Gemini API enables intelligent itinerary generation.
* Vercel and Render simplify deployment and hosting.

---

# Setup Instructions

## Local Setup

### Clone Repository

```bash
git clone <repository-url>
cd ai-travel-planner
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
GEMINI_API_KEY=your_gemini_api_key
```

Start backend:

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:3000
```

Backend runs at:

```text
http://localhost:5000
```

---

# Deployment

## Frontend

Deployed using Vercel.

## Backend

Deployed using Render.

## Database

MongoDB Atlas cloud database.

---

# High-Level Architecture

```text
User
   ↓
Next.js Frontend
   ↓
Express API Server
   ↓
JWT Authentication Middleware
   ↓
MongoDB Atlas
   ↓
Gemini AI API
```

### Flow

1. User logs in.
2. JWT token is generated.
3. Frontend stores token.
4. Protected APIs validate JWT.
5. User submits trip details.
6. Backend sends prompt to Gemini AI.
7. AI generates itinerary.
8. Trip data is stored in MongoDB.
9. User can view, update, or delete trips.

---

# Authentication and Authorization

Authentication is implemented using JWT.

Features:

* Secure login and registration.
* Password hashing using bcrypt.
* JWT token generation.
* Protected routes using middleware.
* User-specific data access.
* Strict data isolation.

Only authenticated users can access travel features.

---

# AI Agent Design and Purpose

The AI component uses Google Gemini.

The user provides:

* Destination
* Number of days
* Budget preference
* Interests

The backend constructs a prompt and sends it to Gemini.

The AI returns:

* Day-wise itinerary
* Hotel recommendations
* Budget estimation
* Packing list

The response is parsed and stored in MongoDB.

---

# Creative Feature

## AI Packing Assistant

A custom feature was implemented that generates a destination-specific packing list.

Benefits:

* Helps travelers remember important items.
* Adapts to trip type and destination.
* Improves travel preparation.

This feature enhances user experience beyond itinerary generation.

---

# Key Design Decisions

### MongoDB

Chosen for flexible document storage.

### JWT Authentication

Provides secure stateless authentication.

### Gemini AI

Selected for high-quality travel recommendations.

### Separate Frontend and Backend

Improves scalability and maintainability.

### User Data Isolation

Every trip is associated with a specific user ID.

---

# Trade-offs

* Gemini responses may vary between requests.
* Trip regeneration can take a few seconds.
* Hotel suggestions are AI-generated rather than live booking results.
* Budget estimates are approximate.

---

# Known Limitations

* No email verification.
* No password reset functionality.
* No real-time flight APIs.
* Hotel data is AI-generated.
* Limited itinerary editing capabilities.
* No image support for destinations.

---

# Future Improvements

* Flight API integration.
* Live hotel booking APIs.
* Email notifications.
* Social trip sharing.
* Map integration.
* Weather forecasts.
* Multi-language support.

---

# Author

Jayanth Goud

AI Travel Planner – Full Stack Engineering Assessment
