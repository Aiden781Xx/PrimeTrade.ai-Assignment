# Quick Start Guide - Task Manager Application

## Prerequisites

Before you begin, make sure you have the following installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (local installation or MongoDB Atlas account) - [Download](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** (comes with Node.js)
- **Git** (optional, for version control)

## Step 1: MongoDB Setup

### Option A: Local MongoDB
1. Download and install MongoDB Community Edition
2. Start MongoDB service:
   - **Windows**: MongoDB runs as a service automatically after installation
   - **Mac**: `brew services start mongodb-community`
   - **Linux**: `systemctl start mongod`

### Option B: MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Get your connection string: `mongodb+srv://username:password@cluster.mongodb.net/taskmanager`

## Step 2: Backend Installation

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your settings
# nano .env  (or use your favorite editor)
```

### .env Configuration

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_super_secure_jwt_secret_key_change_this
NODE_ENV=development
```

If using MongoDB Atlas, change MONGODB_URI to:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/taskmanager?retryWrites=true&w=majority
```

### Start Backend Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

You should see:
```
Server is running on port 5000
MongoDB connected
```

## Step 3: Frontend Installation

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

You should see:
```
VITE v4.x.x  ready in xx ms

Local:    http://localhost:3000/
```

## Step 4: Test the Application

### 1. Open Frontend
- Go to http://localhost:3000 in your browser
- You'll be redirected to the login page

### 2. Register a New Account
- Click "Register"
- Fill in name, email, password
- Submit form
- You'll be logged in automatically and redirected to dashboard

### 3. Create a Task
- Click "+ New Task" button
- Fill in task details (title is required)
- Set priority and due date
- Click "Create Task"

### 4. Test Other Features
- **Search**: Type in the search box to filter tasks
- **Filter by Status**: Select status from dropdown
- **Filter by Priority**: Select priority from dropdown
- **Edit Task**: Click "Edit" button on any task
- **Update Status**: Change status while editing
- **Delete Task**: Click "Delete" button (confirm deletion)
- **View Profile**: Click "Profile" in navbar
- **Edit Profile**: Click "Edit Profile" in modal
- **Logout**: Click "Logout" button

## API Testing with Postman

### 1. Import Postman Collection
1. Open Postman
2. Click "Import"
3. Select `postman_collection.json` from project root
4. All API endpoints will be available

### 2. Test Authentication
1. **Register**: POST /api/auth/register
   - Copy the token from response
2. **Login**: POST /api/auth/login
   - Copy the token from response
3. Set Token in Postman:
   - Click "Collections" → "Task Manager API"
   - Go to "Variables" tab
   - Set `token` variable with your JWT token

### 3. Test Task Endpoints
- All task endpoints require the Bearer token
- Token format: `Bearer YOUR_TOKEN_HERE`

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: 
- Make sure MongoDB is running
- For Windows: Check Services for "MongoDB Server"
- For Mac: `brew services start mongodb-community`
- For Atlas: Verify connection string in .env

### Port Already in Use
```
Error: listen EADDRINUSE :::5000
```
**Solution**:
- Change PORT in backend/.env to a different port (e.g., 5001)
- Update frontend vite.config.js proxy target

### CORS Error
```
Access to XMLHttpRequest has been blocked by CORS policy
```
**Solution**: Ensure backend is running and proxy is configured in vite.config.js

### Module Not Found Error
**Solution**:
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

## Project File Structure

```
frontend-assign/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── tasks.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── .env.example
│   ├── .gitignore
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Register.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskList.jsx
│   │   │   └── ProfileModal.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   └── taskService.js
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── .gitignore
│   └── package.json
│
├── README.md
├── SETUP_GUIDE.md
├── SCALABILITY.md
├── postman_collection.json
└── .gitignore
```

## Key Features Implemented

✅ **User Authentication**
- Registration with email validation
- Login with JWT token
- Protected routes (authentication required)
- Logout functionality
- Token stored in localStorage

✅ **Task Management (CRUD)**
- Create new tasks
- Read/View all tasks
- Update task details, status, and priority
- Delete tasks
- Assign due dates

✅ **Filtering & Search**
- Search by task title or description
- Filter by status (pending, in-progress, completed)
- Filter by priority (low, medium, high)
- Combine multiple filters

✅ **User Profile**
- View profile information
- Update name and bio
- Display avatar

✅ **Responsive Design**
- Bootstrap-powered UI
- Mobile-friendly interface
- Navbar with user info
- Card-based layout

✅ **Security**
- Password hashing with bcryptjs
- JWT token-based authentication
- Protected API endpoints
- CORS enabled

## Next Steps

### For Development
1. Add unit tests (Jest + React Testing Library)
2. Implement error logging (Winston)
3. Add input validation (express-validator)
4. Implement pagination for tasks

### For Production
1. Follow the [SCALABILITY.md](./SCALABILITY.md) guide
2. Set up Docker containers
3. Deploy to cloud platform (Heroku, AWS, DigitalOcean)
4. Configure CI/CD pipeline with GitHub Actions
5. Implement monitoring and error tracking

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the API documentation in README.md
3. Consult the SCALABILITY.md for architecture questions

Happy coding! 🚀
