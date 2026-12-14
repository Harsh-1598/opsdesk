# OpsDesk
A small incident tracker: report production issues, set severity, follow status and keep notes.

## Features
- Register and log in (JWT, bcrypt password hashing)
- Create, view, update and delete incidents
- Severity and status filters, dashboard counts, notes
- Server-side validation; each user sees only their own incidents

## Tech stack
MongoDB, Express 5, React (Vite), Node.js, Jest, Supertest

## Architecture
React client -> Axios -> Express routes (validation, auth) -> controllers -> Mongoose -> MongoDB

## Setup
1. `cd server && npm install`, copy `.env.example` to `.env` and fill it in
2. `npm run dev`
3. In a second terminal: `cd client && npm install && npm run dev`
4. Open http://localhost:5173

Tests: `cd server && npm test` (uses a separate `opsdesk_test` database)

## Screenshots
![Login](docs/screenshots/1-login.png)
![Dashboard](docs/screenshots/2-dashboard.png)
![Incident detail](docs/screenshots/3-incident.png)
![Tests](docs/screenshots/4-tests.png)

## AI development experience
The initial code was generated with Claude (Anthropic). I used Code0 for the activities below.
![Code0](docs/screenshots/5-code0.png)

### 1. TODO: activity, prompt, how it helped, what I verified, outcome
### 2. TODO
### 3. TODO

## Known limitations
- Token is stored in localStorage (exposed if the app had an XSS flaw)
- No pagination, rate limiting, user roles or shared team incidents
