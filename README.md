# Sweety — Blood Glucose Tracker

A personal glucose journal built with React, Express and PostgreSQL for the Kenpath junior full stack assignment. Record up to four readings per day, edit or delete them, and view daily, month-to-date and previous-month reports.

## Prerequisites

- Node.js 22 (LTS) and npm
- PostgreSQL 16, either locally installed or via Docker Desktop with Compose
- Git

## Database

From the repository root, run `docker compose up -d db` and `docker compose ps`. Wait for the database to be healthy. Alternatively, use pgAdmin or psql as a PostgreSQL administrator and execute the following statements separately (CREATE DATABASE cannot run inside a transaction):

```sql
CREATE ROLE sweety WITH LOGIN PASSWORD 'sweety_dev';
CREATE DATABASE sweety OWNER sweety;
```

Use a different password if desired and update the server DATABASE_URL accordingly. Docker credentials are local development examples only. If port 5432 is already in use, use the existing PostgreSQL server or change the Docker host port and DATABASE_URL.

## Backend setup

In PowerShell, from the repository root:

```powershell
cd server
npm install
Copy-Item .env.example .env
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Paste the generated random string into `JWT_SECRET` in `server/.env`. Verify DATABASE_URL and CLIENT_ORIGIN. Then:

```powershell
npm run db:migrate
npm run db:seed
npm run dev
```

API: http://localhost:5000/api/health. Demo account (local only): `demo@example.com` / `DemoOnly123!`. The seed inserts sample readings relative to the current date without duplicating existing slots. Do not use these credentials on a public deployment.

## Frontend setup

Open another terminal at the repository root:

```powershell
cd client
npm install
Copy-Item .env.example .env
npm run dev
```

Open http://localhost:5173. On macOS/Linux, replace `Copy-Item` with `cp`. The frontend and backend time-zone settings must match.

## Testing

The backend includes automated unit and API integration
tests using Jest and Supertest.

- Test suites: 2 passed
- Total tests: 23 passed
- Failed tests: 0
- Manual functional testing: Completed
- Frontend production build: Successful

Run the automated tests:

npm test
```

The Jest unit tests cover glucose validation, leap dates and report boundaries. Supertest integration tests use PostgreSQL and create unique temporary users, cleaning up those users after the suite. Prefer a separate local test database: create `sweety_test` owned by `sweety`, then set `$env:DATABASE_URL=postgresql://sweety:sweety_dev@127.0.0.1:5434/sweety` before running tests. Use `Remove-Item Env:DATABASE_URL` afterward. Never use a production database for tests.

From `client/`, run `npm run build` to verify the production frontend bundle.

## API

| Method | Path | Authentication |
| --- | --- | --- |
| GET | /api/health | No |
| POST | /api/auth/register | No |
| POST | /api/auth/login | No |
| GET | /api/auth/me | Bearer token |
| GET | /api/readings | Bearer token |
| POST | /api/readings | Bearer token |
| PUT | /api/readings/:id | Bearer token |
| DELETE | /api/readings/:id | Bearer token |
| GET | /api/reports?date=2026-10-15 | Bearer token |

Reading request example: `{"date":"2026-10-15","slot":"After lunch","value":145}`. Dates use YYYY-MM-DD. All database access uses parameterized SQL. The unique constraint on user/date/slot plus the four-slot check prevents a fifth reading even during concurrent requests. Reports use one consistent query snapshot and calculate highest, lowest, average (one decimal) and count from the relevant dates.

## Features

- Registration, bcrypt password hashing, JWT login and protected routes
- User-specific CRUD, validation and duplicate protection
- Daily, month-to-date and whole previous-month reports, including daily reading list and empty states
- Bonus: month-to-date line chart and Docker Compose database setup

## Notes

- The app uses Asia/Kolkata as its default calendar time zone (configurable on both sides). Dates are stored as PostgreSQL DATE, not timestamps.
- Four fixed slots make the maximum-four rule redundant at the database level. A fifth submission returns both the daily limit and duplicate explanation.
- The selected date controls all three report periods, including the entire calendar month before the selected date's month.
- Passwords must be at least eight characters and at most 72 UTF-8 bytes, consistent with bcrypt's input limit.
- JWTs expire in one day and are stored in sessionStorage for this local demonstration. For production I would prefer an HttpOnly secure cookie with CSRF protection, add rate limiting, HTTPS, account recovery, stronger security review and privacy controls.
- With more time I would add frontend tests, pagination and continuous integration. No real patient data should be used in this demo.
```

## Application Screenshots

### 1. Login Page
![Login Page](screenshots/01.login.png)

### 2. Registration Page
![Registration Page](screenshots/02.register.png)

### 3. Dashboard
![Dashboard](screenshots/03.dashboard.png)

### 4. Add Glucose Reading
![Add Reading](screenshots/04.add-reading.png)

### 5. Edit Glucose Reading
![Edit Reading](screenshots/05.edit-reading.png)

### 6. Delete Glucose Reading
![Delete Reading](screenshots/06.delete-reading.png)

### 7. Input Validation

The application displays appropriate error messages when invalid
or duplicate glucose readings are submitted.

![Validation Error 1](screenshots/07.validation-error_1.png)

![Validation Error 2](screenshots/08.validation-error_2.png)

### 8. Daily and Monthly Reports
![Reports](screenshots/09.reports.png)

### 9. Glucose Trend Chart
![Glucose Chart](screenshots/10.glucose-chart.png)

### 10. Automated Test Results

All 23 automated tests passed successfully across 2 test suites
using Jest and Supertest.

- Test Suites: 2/2 passed
- Tests: 23/23 passed
- Failed Tests: 0
- Execution Time: 3.806 seconds

![Automated Test Results](screenshots/11.test-cases-passed.png)

