# Fitness App (MERN)

A full-stack web application for browsing and managing exercises. Visitors can search, filter and sort exercises. Registered users can add exercises and edit or delete **only the ones they created**.

Built for the course *Web Applications Programming and Engineering* (semester group project).

## Deployed application

- React client: https://web-project-q9c6.onrender.com
- API base URL: https://fitness-api-hbcu.onrender.com

The API runs on a free Render instance, so the first request after a period of inactivity can take about a minute.

## Technologies

- **Client:** React 19, React Router, Vite
- **Server:** Node.js, Express 4, Mongoose 9
- **Database:** MongoDB (MongoDB Atlas when deployed)
- **Auth:** bcryptjs password hashing, `express-session` sessions stored in MongoDB, HTTP-only cookies
- **Hosting:** Render (Static Site for the client, Web Service for the API)

## Features

- Pages: Home (exercise list), Calculator, About, Login, Register, Add exercise, Edit exercise, with a shared header.
- Responsive layout for desktop and mobile.
- Search, type filter and sort working together on the exercise list.
- Exercises are loaded from the Express API and stored in MongoDB.
- Register, login and logout with cookie-based sessions.
- Create, read, update and delete exercises through the API.
- Only logged-in users can create. Only the owner can update or delete (enforced on the server).
- Loading, error, empty and success messages.

## Project structure

```
client/                React app (Vite)
  src/api.js           all fetch calls to the API
  src/context/         auth state (logged-in user)
  src/components/      Header, ExerciseCard, ExerciseForm, FilterControls, ProtectedRoute
  src/pages/           Home, Calculator, About, Login, Register, ExerciseNew, ExerciseEdit
server/                Express API
  src/app.js           middleware: CORS, JSON, sessions, routes, error handler
  src/models/          User and Exercise Mongoose schemas
  src/routes/          auth.js and exercises.js
  src/middleware/      requireAuth, origin guard, helpers
  scripts/seed.js      adds 12 starter exercises
```

## Local setup

Requirements: Node.js 18+ and a MongoDB database (a free MongoDB Atlas cluster, or a local MongoDB).

### 1. Server

```bash
cd server
npm install
cp .env.example .env      # on Windows PowerShell: Copy-Item .env.example .env
```

Open `server/.env` and fill in the values (see the table below), then:

```bash
npm run seed              # optional: adds 12 starter exercises
npm run dev               # API on http://localhost:5000
```

### 2. Client

```bash
cd client
npm install
npm run dev               # app on http://localhost:5173
```

In development, Vite forwards every `/api` request to `http://localhost:5000` (see `client/vite.config.js`), so no client `.env` file is needed.

## Environment variables (names only)

**server/.env**

| Name | Purpose |
|---|---|
| `PORT` | Port for the API (Render sets this automatically) |
| `NODE_ENV` | `development` locally, `production` on Render |
| `MONGODB_URI` | MongoDB connection string |
| `SESSION_SECRET` | Long random string used to sign session cookies |
| `CLIENT_URL` | Address of the React app, for CORS and the origin check (for example `http://localhost:5173`). Several addresses can be separated by commas |
| `SEED_USER_PASSWORD` | Optional, only used by `npm run seed` |

**client/.env** (optional)

| Name | Purpose |
|---|---|
| `VITE_API_URL` | API address, only if you do not use the Vite proxy / Render rewrite rule |

Real values are never committed. Only `.env.example` files are in the repository.

## API

| Method | Path | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | public | Create account and log in |
| POST | `/api/auth/login` | public | Log in |
| POST | `/api/auth/logout` | any | Destroy the session |
| GET | `/api/auth/me` | public | Current user or `null` |
| GET | `/api/exercises` | public | List all exercises |
| GET | `/api/exercises/:id` | public | One exercise |
| POST | `/api/exercises` | logged in | Create (owner = current user) |
| PUT | `/api/exercises/:id` | owner | Update |
| DELETE | `/api/exercises/:id` | owner | Delete |

Status codes: 200/201 success, 400 invalid data, 401 not logged in, 403 not the owner, 404 not found, 409 email already used.

## Deployment on Render

1. **Database:** create a MongoDB Atlas cluster, a database user, and allow network access from Render. Copy the connection string.
2. **API (Web Service):** root directory `server`, build command `npm install`, start command `npm start`. Environment variables: `NODE_ENV=production`, `MONGODB_URI`, `SESSION_SECRET`, `CLIENT_URL` (the static site address, with no trailing slash).
3. **Client (Static Site):** root directory `client`, build command `npm install && npm run build`, publish directory `dist`.
4. **Redirects/Rewrites on the static site**, in this order:
   1. Source `/api/*`, destination `https://<your-api>.onrender.com/api/*`, action **Rewrite**
   2. Source `/*`, destination `/index.html`, action **Rewrite**

   Rule 1 sends API calls through the client address, so the session cookie is a first-party cookie and also works in private/incognito windows. Rule 2 prevents a 404 when a page such as `/login` is refreshed.
5. Optional: run `npm run seed` once against the hosted database (set `MONGODB_URI` in your local `server/.env`).

## Contribution summary

- **Student 1 (name, ID):** ...
- **Student 2 (name, ID):** ...

## AI declaration

See `AI-USE.md`.
