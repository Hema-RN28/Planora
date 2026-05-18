# Planora

Planora is an AI-powered study companion for students. It combines adaptive study planning, a floating AI mentor chat, gamified progress, streaks, analytics, and a polished dashboard experience.

The project is built with a React/Vite frontend and an Express/MongoDB backend.

## Features

- Responsive React single-page app
- Home, dashboard, mentor, analytics, features, about, contact, settings, and help pages
- User signup and login with JWT authentication
- MongoDB models for users and study plans
- AI mentor chat endpoint with OpenAI support
- Fallback mentor responses when no OpenAI API key is configured
- Pomodoro focus timer
- Gamified UI with XP, streaks, badges, progress cards, and animated interactions
- Vite proxy for local API calls

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- Express
- MongoDB with Mongoose
- JWT authentication
- bcryptjs
- Axios

## Project Structure

```text
Planora/
  index.html
  package.json
  vite.config.js
  tailwind.config.js
  src/
    main.jsx
    App.jsx
    index.css
    components/
    context/
    pages/
  server/
    index.js
    config/
    middleware/
    models/
    routes/
    scripts/
    services/
```

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB running locally or a MongoDB connection string

### Install Dependencies

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root. You can copy the example values from `.env.example`.

```env
MONGO_URI=mongodb://127.0.0.1:27017/planora
JWT_SECRET=your_super_secret_key
PORT=5000
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4o-mini
```

`OPENAI_API_KEY` is optional. Without it, the AI mentor returns built-in fallback responses.

## Running the App

Start the frontend and backend together:

```bash
npm run dev
```

The Vite client runs on:

```text
http://localhost:4200
```

The Express API runs on:

```text
http://localhost:5000
```

You can also run them separately:

```bash
npm run dev:client
npm run dev:server
```

## Available Scripts

```bash
npm run dev        # Start frontend and backend together
npm run dev:client # Start Vite frontend
npm run dev:server # Start Express backend with nodemon
npm run build      # Build frontend for production
npm run preview    # Preview production build
npm start          # Start Express backend
```

## API Overview

### Auth

- `POST /api/auth/register` - create a user account
- `POST /api/auth/login` - log in and receive a JWT
- `POST /api/auth/verify` - demo verification endpoint

### Study Plan

- `GET /api/plan` - get the authenticated user's study plan
- `POST /api/plan/generate` - create or update a study plan
- `POST /api/plan/complete` - mark a task complete

### Chat

- `POST /api/chat/message` - send a prompt to the AI mentor
- `POST /api/chat/upload` - placeholder endpoint for future notes upload support

## Notes

- `app.js` and `styles.css` appear to be an older static version of the app. The current active application uses `src/main.jsx`.
- The dashboard and analytics pages currently include demo data and client-side interactions.
- The backend requires a valid `JWT_SECRET` for auth routes to work correctly.

## Build

```bash
npm run build
```

The production build is generated in `dist/`.
