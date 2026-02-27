# Job Tracker API

A REST API for contractors and service businesses to manage clients and jobs. Built with Node.js, Express, MongoDB, and JWT authentication.

**Live URL:** https://job-tracker-api.onrender.com *(replace after deploy)*

---

## Features

- JWT-based authentication (register / login)
- Full CRUD for Clients and Jobs
- Data isolation — users can only access their own data
- Job filtering by status and client
- Input validation via express-validator
- Centralized error handling (CastError, ValidationError, duplicate key)

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB Atlas (Mongoose ODM)
- **Auth:** JSON Web Tokens (JWT) + bcryptjs
- **Validation:** express-validator
- **Deploy:** Render

---

## Endpoints

### Auth — `/api/auth`

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/register` | None | Register new user, returns JWT |
| POST | `/login` | None | Login, returns JWT |

### Clients — `/api/clients`

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | `/` | Required | Get all clients (scoped to user) |
| POST | `/` | Required | Create a client |
| GET | `/:id` | Required | Get one client |
| PUT | `/:id` | Required | Update a client |
| DELETE | `/:id` | Required | Delete a client |

### Jobs — `/api/jobs`

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | `/` | Required | Get all jobs (supports `?status=` and `?clientId=`) |
| POST | `/` | Required | Create a job |
| GET | `/:id` | Required | Get one job (with populated client) |
| PUT | `/:id` | Required | Update a job |
| DELETE | `/:id` | Required | Delete a job |
| GET | `/client/:clientId` | Required | All jobs for a specific client |

**Valid job statuses:** `Pending` / `In Progress` / `Completed` / `Cancelled`

---

## Sample Requests

### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "secret123"
}
```

**Response:**
```json
{
  "_id": "64ab...",
  "name": "Jane Doe",
  "email": "jane@example.com",
  "token": "eyJhbGci..."
}
```

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "jane@example.com",
  "password": "secret123"
}
```

### Create a Client
```http
POST /api/clients
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Acme Corp",
  "email": "contact@acme.com",
  "phone": "555-1234",
  "address": "123 Main St, NY",
  "notes": "Key account"
}
```

### Create a Job
```http
POST /api/jobs
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Roof Repair",
  "description": "Fix leaking section on east side",
  "client": "<clientId>",
  "status": "In Progress",
  "cost": 1500,
  "startDate": "2025-03-01",
  "endDate": "2025-03-05"
}
```

### Filter Jobs by Status
```http
GET /api/jobs?status=Pending
Authorization: Bearer <token>
```

### Filter Jobs by Client
```http
GET /api/jobs?clientId=<clientId>
Authorization: Bearer <token>
```

### Get All Jobs for a Client
```http
GET /api/jobs/client/<clientId>
Authorization: Bearer <token>
```

---

## Local Setup

```bash
# 1. Clone the repo
git clone https://github.com/Eduart80/job-tracker-api.git
cd job-tracker-api

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env
# Fill in MONGO_URI and JWT_SECRET in .env

# 4. Start dev server
npm run dev
```

The API will be available at `http://localhost:5000`.

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret key for signing JWTs |
| `PORT` | Server port (default: 5000) |
| `NODE_ENV` | `development` or `production` |

---

## Deployment (Render)

1. Push to GitHub
2. Create a new **Web Service** on [Render](https://render.com)
3. Set **Build Command:** `npm install`
4. Set **Start Command:** `npm start`
5. Add environment variables: `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`

> Free tier services spin down after 15 min of inactivity — first request after idle may take ~30s.

---

## Data Models

### User
| Field | Type | Notes |
|-------|------|-------|
| name | String | Required |
| email | String | Required, unique |
| password | String | bcrypt hashed, min 6 chars |

### Client
| Field | Type | Notes |
|-------|------|-------|
| owner | ObjectId | Ref: User |
| name | String | Required |
| email | String | |
| phone | String | |
| address | String | |
| notes | String | |

### Job
| Field | Type | Notes |
|-------|------|-------|
| owner | ObjectId | Ref: User |
| client | ObjectId | Ref: Client, required |
| title | String | Required |
| description | String | |
| status | String | Enum, default: Pending |
| cost | Number | Min: 0 |
| startDate | Date | |
| endDate | Date | |
