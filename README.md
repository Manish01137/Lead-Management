
# Lead Management Dashboard

A full-stack lead management app built with React, Node.js, Express, and MongoDB.

## Live Demo
- Frontend: https://lead-management-ewoi.onrender.com/login
- Backend: https://lead-management-api-24ti.onrender.com

## Tech Stack
- Frontend: React, Tailwind CSS
- Backend: Node.js, Express
- Database: MongoDB Atlas
- Auth: JWT

## Setup

### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm start
```

## Environment Variables

### Backend (.env)
```
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
PORT=4000
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:4000/api
```

## Features
- JWT Authentication
- Add, Edit, Delete Leads
- Search and Filter
- Responsive UI
