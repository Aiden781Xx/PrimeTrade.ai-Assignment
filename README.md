# Task Manager - Full Stack Application

A modern, scalable web application with authentication and task management built with React + Vite frontend and Node.js/Express backend.

## Features

✅ **Authentication**
- User registration and login with JWT
- Password hashing with bcrypt
- Protected routes

✅ **Dashboard**
- Create, Read, Update, Delete (CRUD) tasks
- Search and filter tasks by status and priority
- User profile management
- Responsive design with Bootstrap

✅ **Security**
- JWT-based authentication
- Secure password hashing
- Protected API endpoints
- CORS enabled

## Project Structure

```
frontend-assign/
├── frontend/          # React + Vite Frontend
│   ├── src/
│   │   ├── pages/     # Page components (Login, Register, Dashboard)
│   │   ├── components/ # Reusable components (Navbar, TaskForm, etc)
│   │   ├── services/  # API services
│   │   ├── context/   # Auth context for state management
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── backend/           # Node.js + Express Backend
    ├── models/        # Mongoose schemas (User, Task)
    ├── routes/        # API routes
    ├── controllers/   # Business logic
    ├── middleware/    # Auth middleware
    ├── server.js
    └── package.json
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Installation & Setup

### Backend Setup

1. Navigate to backend folder
```bash
cd backend
```

2. Install dependencies
```bash
npm install
```

3. Create `.env` file from `.env.example`
```bash
cp .env.example .env
```

4. Update `.env` with your MongoDB URI and JWT secret
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

5. Start the backend server
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend folder
```bash
cd frontend
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## API Documentation

### Authentication Endpoints

#### Register
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "passwordConfirm": "password123"
}

Response: 201 Created
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "avatar_url"
  }
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "success": true,
  "token": "jwt_token_here",
  "user": { ... }
}
```

#### Get Profile (Protected)
```
GET /api/auth/profile
Authorization: Bearer {token}

Response: 200 OK
{
  "success": true,
  "user": { ... }
}
```

#### Update Profile (Protected)
```
PUT /api/auth/profile
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Jane Doe",
  "bio": "User bio",
  "avatar": "avatar_url"
}
```

### Task Endpoints

#### Get All Tasks (Protected)
```
GET /api/tasks?status=pending&priority=high&search=project

Response: 200 OK
{
  "success": true,
  "count": 5,
  "tasks": [ ... ]
}
```

#### Create Task (Protected)
```
POST /api/tasks
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the React application",
  "priority": "high",
  "dueDate": "2024-12-31"
}
```

#### Update Task (Protected)
```
PUT /api/tasks/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Updated title",
  "status": "in-progress",
  "priority": "medium"
}
```

#### Delete Task (Protected)
```
DELETE /api/tasks/:id
Authorization: Bearer {token}
```

## Scalability Considerations

### Frontend Scaling
1. **State Management**: Migrate to Redux or Zustand for complex state
2. **Code Splitting**: Implement lazy loading for routes
3. **Performance**: Use React.memo, useMemo for optimization
4. **Testing**: Add Jest and React Testing Library
5. **Build Optimization**: Enable gzip compression and minification

### Backend Scaling
1. **Database**: Add indexes, implement caching (Redis)
2. **API**: Rate limiting, pagination, compression middleware
3. **Security**: Implement role-based access control (RBAC)
4. **Monitoring**: Add logging and error tracking (Sentry)
5. **Deployment**: Use Docker, Kubernetes for containerization
6. **Microservices**: Split into separate services (Auth, Tasks, Users)

### Application Level
1. **CI/CD**: Implement GitHub Actions for automated testing and deployment
2. **API Gateway**: Use reverse proxy for load balancing
3. **CDN**: Serve static assets from CDN
4. **Database Replication**: Implement master-slave for high availability

## Security Best Practices Implemented

✅ Password hashing with bcryptjs
✅ JWT-based authentication with expiration
✅ Protected API routes with middleware
✅ CORS enabled for cross-origin requests
✅ Input validation on both client and server
✅ Error messages don't expose sensitive information

## Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_very_secure_jwt_secret_key
NODE_ENV=development
```

## Testing with Postman

1. Import the provided Postman collection
2. Register a new user or login
3. Copy the JWT token from response
4. Set Authorization header: `Bearer {token}`
5. Test other endpoints

## Contributing

This is an assignment project. For improvements or issues, please create a pull request or issue.

## License

MIT
