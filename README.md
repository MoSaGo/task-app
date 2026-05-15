# Task App - Fullstack (React + Django REST Framework)

Fullstack task management application with JWT authentication, built using React (Frontend) and Django REST Framework (Backend).

---

## Live Demo

> Coming soon

---

## Author

**Moises S.**

---

## Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Axios
- React Router
- Context API
- TailwindCSS

### Backend
- Django 5.x
- Django REST Framework
- SimpleJWT
- SQLite (development) / PostgreSQL (production-ready)
- drf-spectacular (Swagger/OpenAPI)

---

## Features

### Authentication
- JWT Login / Register / Logout
- Refresh Token Rotation
- Protected routes (frontend & backend)

### Backend
- REST API
- CRUD for tasks
- Each user can only access their own tasks
- Brute force protection on authentication
- API documentation with Swagger

### Frontend
- Authentication state with Context API
- Axios interceptors (auto token refresh)
- Protected / Public routes
- Backend error handling
- Responsive UI with TailwindCSS

---

## Project Structure

```bash
task-app/
 ├── frontend/
 ├── backend/
 ├── README.md
```

---

## Installation

### 1. Clone repository

```bash
git clone <repo-url>
cd task-app
```

---

## Backend Setup (Django)

```bash
cd backend
python -m venv venv
```

### Activate virtual environment

**Windows**
```bash
venv\Scripts\activate
```

**Mac/Linux**
```bash
source venv/bin/activate
```

### Install dependencies

```bash
pip install -r requirements.txt
```

### Run migrations

```bash
python manage.py migrate
```

### Start server

```bash
python manage.py runserver
```

Backend available at:
```
http://localhost:8000
```

---

## API Documentation

Swagger UI:
```
http://localhost:8000/api/docs/
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend available at:
```
http://localhost:5173
```

---

## API Endpoints

### Authentication
- POST `/api/users/register/`
- POST `/api/users/login/`
- POST `/api/users/refresh/`
- POST `/api/users/logout/`

### User
- GET `/api/users/profile/`

### Tasks
- GET `/api/tasks/`
- POST `/api/tasks/`
- PUT `/api/tasks/<id>/`
- DELETE `/api/tasks/<id>/`

---

## Security

- JWT Authentication
- Refresh Token Rotation
- Protected API routes
- User data isolation
- Basic brute force protection

---

## Notes

- SQLite used for development
- Ready for PostgreSQL deployment
- Frontend communicates via Axios interceptors
- Full API documentation available in Swagger

---

## Goal

This project demonstrates:
- Fullstack architecture design
- Authentication and authorization system
- REST API development with Django REST Framework
- Frontend state management
- Secure user-based data handling