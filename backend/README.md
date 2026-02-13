# Backend - Task Manager API

Express.js backend server with MongoDB and JWT authentication.

## Quick Start

### Installation

```bash
npm install
```

### Configuration

Create `.env` file:
```bash
cp .env.example .env
```

Update values in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

### Run Server

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Server will be available at `http://localhost:5000`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### Tasks

- `GET /api/tasks` - Get all tasks (protected)
- `POST /api/tasks` - Create task (protected)
- `GET /api/tasks/:id` - Get single task (protected)
- `PUT /api/tasks/:id` - Update task (protected)
- `DELETE /api/tasks/:id` - Delete task (protected)

## Project Structure

```
backend/
├── models/
│   ├── User.js
│   └── Task.js
├── routes/
│   ├── auth.js
│   └── tasks.js
├── controllers/
│   ├── authController.js
│   └── taskController.js
├── middleware/
│   └── auth.js
├── .env.example
├── .gitignore
├── Dockerfile
├── server.js
└── package.json
```

## Database

- **Database**: MongoDB
- **Connection**: Local or MongoDB Atlas
- **Collections**: Users, Tasks

## Security

- Password hashing with bcryptjs
- JWT token-based authentication
- Protected routes with middleware
- Environment variables for sensitive data

## Testing

Create a test user:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Test User",
    "email":"test@example.com",
    "password":"password123",
    "passwordConfirm":"password123"
  }'
```

## Dependencies

- **express** - Web server framework
- **mongoose** - MongoDB ODM
- **jsonwebtoken** - JWT authentication
- **bcryptjs** - Password hashing
- **cors** - Cross-origin resource sharing
- **express-validator** - Input validation
- **dotenv** - Environment variables

## Environment Variables

```env
PORT=5000              # Server port
MONGODB_URI=...        # MongoDB connection string
JWT_SECRET=...         # JWT signing secret
NODE_ENV=development   # Environment (development/production)
```

## Docker

Build and run with Docker:

```bash
# Build image
docker build -t task-manager-backend .

# Run container
docker run -p 5000:5000 \
  -e MONGODB_URI=mongodb://host.docker.internal:27017/taskmanager \
  task-manager-backend
```

Or use docker-compose from root directory:

```bash
docker-compose up backend
```

## Error Handling

All endpoints return JSON responses with `success` and `message` fields.

**Success Response:**
```json
{
  "success": true,
  "data": { ... }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description"
}
```

## Support

For issues or questions, see the main [README.md](../README.md) or [SETUP_GUIDE.md](../SETUP_GUIDE.md).
