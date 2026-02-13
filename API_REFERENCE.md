# API Reference - Task Manager

Complete API documentation with request/response examples.

## Base URL

```
Development: http://localhost:5000
Production: https://your-domain.com
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN_HERE
```

---

## Authentication Endpoints

### 1. Register User

**Endpoint:** `POST /api/auth/register`

**Public Route** ✅

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "passwordConfirm": "password123"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=default"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Email is already in use"
}
```

**Validation Rules:**
- Name: Required, non-empty string
- Email: Required, valid email format, must be unique
- Password: Required, minimum 6 characters
- Passwords: Must match

---

### 2. Login User

**Endpoint:** `POST /api/auth/login`

**Public Route** ✅

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=default"
  }
}
```

**Error Response (401 Unauthorized):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

### 3. Get User Profile

**Endpoint:** `GET /api/auth/profile`

**Protected Route** 🔒

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "bio": "I love coding!",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=default",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

**Error Response (401 Unauthorized):**
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

---

### 4. Update User Profile

**Endpoint:** `PUT /api/auth/profile`

**Protected Route** 🔒

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Jane Doe",
  "bio": "Updated bio",
  "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=custom"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Jane Doe",
    "email": "john@example.com",
    "bio": "Updated bio",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=custom",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T11:45:00Z"
  }
}
```

---

## Task Endpoints

### 5. Get All Tasks

**Endpoint:** `GET /api/tasks`

**Protected Route** 🔒

**Query Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| status | string | Filter by status: pending, in-progress, completed |
| priority | string | Filter by priority: low, medium, high |
| search | string | Search by title or description |
| page | number | Pagination page number (when added) |
| limit | number | Items per page (when added) |

**Example Request:**
```
GET /api/tasks?status=pending&priority=high&search=project
```

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
```

**Response (200 OK):**
```json
{
  "success": true,
  "count": 3,
  "tasks": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Complete project",
      "description": "Finish the React application",
      "status": "in-progress",
      "priority": "high",
      "user": "507f1f77bcf86cd799439011",
      "dueDate": "2024-02-28T00:00:00Z",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    },
    {
      "_id": "507f1f77bcf86cd799439013",
      "title": "Review code",
      "description": "Code review for backend PR",
      "status": "pending",
      "priority": "high",
      "user": "507f1f77bcf86cd799439011",
      "dueDate": "2024-02-25T00:00:00Z",
      "createdAt": "2024-01-14T15:20:00Z",
      "updatedAt": "2024-01-14T15:20:00Z"
    }
  ]
}
```

---

### 6. Create Task

**Endpoint:** `POST /api/tasks`

**Protected Route** 🔒

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Design landing page",
  "description": "Create mockups for the new landing page",
  "priority": "high",
  "dueDate": "2024-03-01"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "task": {
    "_id": "507f1f77bcf86cd799439014",
    "title": "Design landing page",
    "description": "Create mockups for the new landing page",
    "status": "pending",
    "priority": "high",
    "user": "507f1f77bcf86cd799439011",
    "dueDate": "2024-03-01T00:00:00Z",
    "createdAt": "2024-01-15T11:00:00Z",
    "updatedAt": "2024-01-15T11:00:00Z"
  }
}
```

**Validation Rules:**
- Title: Required, non-empty string
- Priority: Optional, one of: low, medium, high (default: medium)
- dueDate: Optional, ISO 8601 format

---

### 7. Get Single Task

**Endpoint:** `GET /api/tasks/:id`

**Protected Route** 🔒

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
```

**URL Parameters:**
- `id` - Task ID (required)

**Response (200 OK):**
```json
{
  "success": true,
  "task": {
    "_id": "507f1f77bcf86cd799439014",
    "title": "Design landing page",
    "description": "Create mockups for the new landing page",
    "status": "pending",
    "priority": "high",
    "user": "507f1f77bcf86cd799439011",
    "dueDate": "2024-03-01T00:00:00Z",
    "createdAt": "2024-01-15T11:00:00Z",
    "updatedAt": "2024-01-15T11:00:00Z"
  }
}
```

**Error Response (401 Unauthorized):**
```json
{
  "success": false,
  "message": "Not authorized to access this task"
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Task not found"
}
```

---

### 8. Update Task

**Endpoint:** `PUT /api/tasks/:id`

**Protected Route** 🔒

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json
```

**URL Parameters:**
- `id` - Task ID (required)

**Request Body (all fields optional):**
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "status": "in-progress",
  "priority": "medium",
  "dueDate": "2024-03-15"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "task": {
    "_id": "507f1f77bcf86cd799439014",
    "title": "Updated title",
    "description": "Updated description",
    "status": "in-progress",
    "priority": "medium",
    "user": "507f1f77bcf86cd799439011",
    "dueDate": "2024-03-15T00:00:00Z",
    "createdAt": "2024-01-15T11:00:00Z",
    "updatedAt": "2024-01-15T12:30:00Z"
  }
}
```

**Valid Status Values:**
- `pending` - Task not started
- `in-progress` - Task in progress
- `completed` - Task finished

**Valid Priority Values:**
- `low` - Low priority
- `medium` - Medium priority
- `high` - High priority

---

### 9. Delete Task

**Endpoint:** `DELETE /api/tasks/:id`

**Protected Route** 🔒

**Headers:**
```
Authorization: Bearer YOUR_TOKEN
```

**URL Parameters:**
- `id` - Task ID (required)

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Task deleted"
}
```

**Error Response (401 Unauthorized):**
```json
{
  "success": false,
  "message": "Not authorized to delete this task"
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Task not found"
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing/invalid token |
| 404 | Not Found - Resource doesn't exist |
| 500 | Server Error - Internal server error |

---

## Error Responses

All error responses follow this format:

```json
{
  "success": false,
  "message": "Error description"
}
```

---

## Rate Limiting

Currently no rate limiting implemented. For production, consider:
- 100 requests per minute per IP
- 1000 requests per hour per user
- Implement using `express-rate-limit`

---

## Pagination

Currently returns all results. For large datasets, add pagination:

```
GET /api/tasks?page=1&limit=20
```

---

## CORS

The API has CORS enabled for:
- Frontend: http://localhost:3000 (development)
- Update for production domain

---

## Future Enhancements

- [ ] Add pagination
- [ ] Add sort options
- [ ] Add advanced filtering
- [ ] Add rate limiting
- [ ] Add caching headers
- [ ] Add API versioning (/v1/, /v2/)
- [ ] Add webhooks
- [ ] Add GraphQL endpoint

---

## Testing

Use Postman collection provided: `postman_collection.json`

Steps:
1. Import collection in Postman
2. Register/Login to get token
3. Set token in collection variables
4. Test all endpoints

---

## Need Help?

- Check README.md for overview
- See SETUP_GUIDE.md for troubleshooting
- Review DEPLOYMENT.md for production questions
