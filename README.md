# Lesson & Content Management Module
### LMS Backend — Sudeep Sharma

---

## Overview
This module handles all lesson and course content management for the LMS (Learning Management System) backend. Built with Node.js, Express, and PostgreSQL.

---

## Tech Stack
- **Runtime** — Node.js
- **Framework** — Express.js
- **Database** — PostgreSQL (pg library)
- **Validation** — express-validator
- **Environment** — dotenv
- **CORS** — cors

---

## Folder Structure
```
lms-backend/
├── src/
│   ├── config/
│   │   └── db.js                  # PostgreSQL connection
│   ├── controllers/
│   │   └── lessonController.js    # Request/response handling
│   ├── middlewares/
│   │   ├── errorMiddleware.js     # Global error handler
│   │   └── validateMiddleware.js  # Validation middleware
│   ├── models/
│   │   └── lessonModel.js         # Database queries
│   ├── routes/
│   │   └── lessonRoutes.js        # API routes
│   ├── utils/
│   │   └── responseHandler.js     # Consistent response format
│   └── validators/
│       └── lessonValidator.js     # express-validator rules
├── .env
├── .gitignore
├── package.json
└── server.js
```

---

## Environment Setup

Create a `.env` file in the root directory:
```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=lms
DB_PASSWORD=yourpassword
DB_PORT=5432
PORT=8000
```

---

## Installation & Running

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Run in production mode
npm start
```

Server runs on `http://localhost:8000`

---

## Database

The `lessons` table is auto-created on server start:

```sql
CREATE TABLE IF NOT EXISTS lessons (
  id SERIAL PRIMARY KEY,
  course_id INTEGER NOT NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT,
  order_index INTEGER DEFAULT 1,
  duration_min INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## API Endpoints

### Base URL: `http://localhost:8000/api`

---

### 1. Add Lesson
```
POST /lessons
```
**Request Body:**
```json
{
  "course_id": 1,
  "title": "Introduction to Node.js",
  "content": "This lesson covers basics of Node.js",
  "order_index": 1,
  "duration_min": 30
}
```
**Response:**
```json
{
  "success": true,
  "message": "Lesson created successfully",
  "data": {
    "lesson_id": 1,
    "course_id": 1,
    "title": "Introduction to Node.js",
    "content": "This lesson covers basics of Node.js",
    "order_index": 1,
    "duration_min": 30,
    "created_at": "2026-05-27T11:02:31.393Z"
  }
}
```

---

### 2. Get All Lessons
```
GET /lessons
```
**Response:**
```json
{
  "success": true,
  "message": "Lessons fetched successfully",
  "data": [...]
}
```

---

### 3. Get Lesson by ID
```
GET /lessons/:id
```
**Response:**
```json
{
  "success": true,
  "message": "Lesson fetched successfully",
  "data": {
    "lesson_id": 1,
    "course_id": 1,
    "title": "Introduction to Node.js",
    "content": "This lesson covers basics of Node.js",
    "order_index": 1,
    "duration_min": 30,
    "created_at": "2026-05-27T11:02:31.393Z"
  }
}
```

---

### 4. Get All Lessons by Course
```
GET /lessons/course/:course_id
```
**Response:**
```json
{
  "success": true,
  "message": "Lessons fetched successfully",
  "data": [
    {
      "lesson_id": 1,
      "course_id": 1,
      "title": "Introduction to Node.js",
      "content": "This lesson covers basics of Node.js",
      "order_index": 1,
      "duration_min": 30,
      "created_at": "2026-05-27T11:02:31.393Z"
    }
  ]
}
```

---

### 5. Update Lesson
```
PUT /lessons/:id
```
**Request Body:**
```json
{
  "title": "Advanced Node.js",
  "content": "Updated content here",
  "order_index": 2,
  "duration_min": 45
}
```
**Response:**
```json
{
  "success": true,
  "message": "Lesson updated successfully",
  "data": {...}
}
```

---

### 6. Delete Lesson
```
DELETE /lessons/:id
```
**Response:**
```json
{
  "success": true,
  "message": "Lesson deleted successfully",
  "data": null
}
```

---

## Validations

| Field | Rule |
|---|---|
| `course_id` | Required, must be integer |
| `title` | Required, cannot be empty |
| `content` | Required on create |
| `order_index` | Optional, must be positive integer |
| `duration_min` | Optional, must be positive integer |
| `id` (param) | Must be positive integer, rejects alphabets |

---

## Error Responses

### 400 — Validation Error
```json
{
  "success": false,
  "errors": [
    {
      "type": "field",
      "msg": "Lesson title is required",
      "path": "title",
      "location": "body"
    }
  ]
}
```

### 404 — Not Found
```json
{
  "success": false,
  "message": "Lesson not found"
}
```

### 500 — Server Error
```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

---

## Author
**Sudeep Sharma** — Lesson & Content Management  
LMS Backend Team
