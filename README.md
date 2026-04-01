# LeadFlow — Lead Management Dashboard

A full-stack Lead Management Dashboard built with React, Node.js, Express, and MongoDB.

---

## 🗂 Project Architecture

```
lead-management/
├── backend/                  # Node.js + Express API
│   ├── src/
│   │   ├── config/           # Database connection
│   │   ├── controllers/      # Route handlers (auth, leads)
│   │   ├── middleware/       # JWT auth middleware
│   │   ├── models/           # Mongoose schemas (User, Lead)
│   │   └── routes/           # Express routers
│   ├── .env.example
│   └── package.json
├── frontend/                 # React + Tailwind CSS
│   ├── src/
│   │   ├── components/       # Reusable UI (Modal, Badge, Spinner…)
│   │   ├── context/          # AuthContext (global auth state)
│   │   ├── hooks/            # useLeads (API interactions)
│   │   ├── pages/            # LoginPage, DashboardPage
│   │   └── utils/            # Axios instance with interceptors
│   ├── .env.example
│   └── package.json
├── render.yaml               # Render deployment config
└── README.md
```

---

## ⚙️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (Mongoose ODM) |
| Auth | JWT (jsonwebtoken + bcryptjs) |
| Validation | express-validator (backend), custom (frontend) |
| Deployment | Render (backend) + Render Static Site (frontend) |

---

## 🚀 Local Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free tier works)

### 1. Clone & Install

```bash
git clone https://github.com/your-username/lead-management.git
cd lead-management
npm run install:all
```

### 2. Backend Environment Variables

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/lead-management
JWT_SECRET=your_random_long_secret_here
JWT_EXPIRES_IN=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

> **Tip:** Generate a strong JWT secret: `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`

### 3. Frontend Environment Variables

```bash
cp frontend/.env.example frontend/.env
```

Edit `frontend/.env`:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Run Locally

In two separate terminals:

```bash
# Terminal 1 — Backend
npm run dev:backend

# Terminal 2 — Frontend
npm run dev:frontend
```

- Backend: http://localhost:5000
- Frontend: http://localhost:3000

---

## 🌐 Deployment on Render

### Backend (Web Service)

1. Push repo to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your GitHub repo
4. Settings:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add Environment Variables:
   - `MONGODB_URI` — your Atlas connection string
   - `JWT_SECRET` — random secret key
   - `JWT_EXPIRES_IN` — `7d`
   - `NODE_ENV` — `production`
   - `FRONTEND_URL` — your frontend URL (after deploying frontend)

### Frontend (Static Site)

1. Render → New → Static Site
2. Connect same GitHub repo
3. Settings:
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `build`
4. Add Environment Variable:
   - `REACT_APP_API_URL` — your backend Render URL + `/api`

---

## 📡 API Reference

### Auth

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login & receive JWT |
| GET | `/api/auth/me` | Private | Get current user |

### Leads

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/leads` | Private | Get all leads (supports `?search=&status=`) |
| GET | `/api/leads/:id` | Private | Get single lead |
| POST | `/api/leads` | Private | Create new lead |
| PUT | `/api/leads/:id` | Private | Update lead |
| DELETE | `/api/leads/:id` | Private | Delete lead |

All private routes require: `Authorization: Bearer <token>`

---

## 🗄 Database Schema

### Users Collection
| Field | Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique identifier |
| `email` | String | Unique, required |
| `password` | String | bcrypt hashed |
| `createdAt` | Date | Auto-generated |

### Leads Collection
| Field | Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique identifier |
| `userId` | ObjectId | Reference to User |
| `name` | String | Lead's full name |
| `email` | String | Lead's email |
| `phone` | String | Lead's phone |
| `status` | Enum | New / Contacted / Closed |
| `createdAt` | Date | Auto-generated |

---

## ✅ Features

- 🔐 JWT authentication with secure bcrypt password hashing
- 📋 Full CRUD for leads (create, read, update, delete)
- 🔍 Real-time search across name, email, phone
- 🏷 Filter by lead status
- 📊 Stats cards (total, new, contacted, closed)
- ↕️ Client-side column sorting
- ⚡ Debounced search (300ms)
- 🔔 Toast notifications for all actions
- 💅 Responsive dark UI with glassmorphism
- 🛡 Protected routes (frontend + backend)
- ✅ Input validation on both frontend and backend
- 🚨 Global 401 handler with auto-redirect to login
