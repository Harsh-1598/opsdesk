# OpsDesk

A small MERN incident tracker for development teams: report production issues, set severity, follow their status and keep investigation notes.

## Features
- Register and log in (JWT authentication, bcrypt password hashing)
- Create, view, update and delete incidents
- Severity levels: low, medium, high, critical
- Status tracking: open, investigating, resolved
- Filters by status and severity, dashboard counts, incident notes
- Server-side validation and central error handling
- Each user can access only their own incidents

## Tech Stack
- **Frontend:** React (Vite), React Router, Axios
- **Backend:** Node.js, Express 5, express-validator
- **Database:** MongoDB with Mongoose
- **Testing:** Jest, Supertest

## Architecture
React -> Axios -> Express routes (auth, validation) -> Controllers -> Mongoose -> MongoDB

```
client/src
  pages/          AuthPage, Dashboard, IncidentPage
  api.js          Axios instance and token handling
server/src
  routes/         endpoints and validation rules
  controllers/    business logic
  models/         User, Incident
  middleware/     authentication and error handling
server/tests      API tests
```

## API Endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Create an account |
| POST | /api/auth/login | Log in |
| GET | /api/incidents | List incidents (filter by status, severity) |
| GET | /api/incidents/stats | Count incidents by status |
| POST | /api/incidents | Create an incident |
| GET | /api/incidents/:id | View an incident |
| PATCH | /api/incidents/:id | Update an incident |
| DELETE | /api/incidents/:id | Delete an incident |
| POST | /api/incidents/:id/notes | Add a note |

## Setup and Installation
Requirements: Node.js 20.19+ or 22.12+, and a MongoDB database (local or Atlas).

```bash
git clone https://github.com/Harsh-1598/opsdesk.git
cd opsdesk/server
npm install
cp .env.example .env    # then set MONGO_URI and JWT_SECRET
```

## Running the Application
Backend (from `server`):
```bash
npm run dev
```

Frontend (second terminal, from the project root):
```bash
cd client
npm install
npm run dev
```
Open http://localhost:5173

## Testing
From `server`:
```bash
npm test
```
Tests use a separate `opsdesk_test` database. They cover missing tokens, duplicate email, title validation, incident creation, and blocking another user from viewing, updating or deleting an incident.

## Screenshots
### Login
![Login](docs/screenshots/1-login.png)

### Dashboard
![Dashboard](docs/screenshots/2-dashboard.png)

### Incident Detail
![Incident detail](docs/screenshots/3-incident.png)

### Test Results
![Tests](docs/screenshots/4-tests.png)

## AI Development Experience
I used AI assistance to build this project. The Code0 activities I carried out are listed below.

![Code0](docs/screenshots/5-code0.png)

### 1. Understanding authentication and ownership
- **Task:** Asked Code0 to explain JWT auth and incident ownership.
- **Result:** The first answer described `config/jwt.js` and cookie auth, which do not exist. I asked again with exact file names.
- **Verification:** Checked the Authorization header, 1 day token expiry and owner filter in the code.
- **Outcome:** Rejected the first answer and used the second.

### 2. Security review
- **Task:** Asked Code0 to list security issues in `server/src` without changing code.
- **Result:** It reported missing rate limiting, open CORS, missing security headers and other items.
- **Verification:** Those three findings were correct. Its claim of a `findOne` race in register was wrong, and `express.json()` already has a 100kb limit.
- **Outcome:** Listed the valid findings under Known Limitations.

### 3. Testing
- **Task:** Asked Code0 to test that another user cannot update or delete my incident.
- **Result:** It added two tests to `server/tests/api.test.js`.
- **Verification:** Reviewed the change and ran `npm test`: 7 tests passed.
- **Outcome:** Kept both tests.

## Known Limitations
- Token is stored in localStorage (exposed if the app had an XSS flaw)
- No rate limiting on login or register
- CORS allows all origins and no security headers are set
- No pagination or limit on the number of notes
- No user roles or shared team incidents