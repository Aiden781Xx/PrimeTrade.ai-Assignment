# Frontend - Task Manager UI

React + Vite frontend for Task Manager application with responsive Bootstrap design.

## Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Frontend will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## Features

- User authentication (Register/Login/Logout)
- Protected dashboard with authentication
- CRUD operations on tasks
- Search and filter functionality
- User profile management
- Responsive Bootstrap design
- Real-time state management

## Project Structure

```
frontend/
├── src/
│   ├── pages/
│   │   ├── Register.jsx
│   │   ├── Login.jsx
│   │   └── Dashboard.jsx
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── TaskForm.jsx
│   │   ├── TaskList.jsx
│   │   └── ProfileModal.jsx
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   └── taskService.js
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

## Pages

### Register Page
- User registration with validation
- Password confirmation
- Links to login page
- Auto-login after registration

### Login Page
- Email and password fields
- Validation
- Links to registration
- Auto-redirect to dashboard after login

### Dashboard
- Task list with search and filters
- Create new task form
- Edit and delete tasks
- Filter by status and priority
- User profile access
- Logout functionality

## Components

### Navbar
- User welcome message
- Profile button
- Logout button
- Responsive design

### TaskForm
- Create/Edit task form
- Title, description, priority, due date
- Form validation
- Submit and cancel buttons

### TaskList
- Display tasks in card format
- Shows priority and status badges
- Edit button
- Delete button with confirmation

### ProfileModal
- Display user profile
- Edit profile button
- Update name and bio

## Services

### API Service
- Axios instance with auto-token injection
- Base URL: `/api`
- CORS headers configured
- Request interceptors for authentication

### Auth Service
- Register: `register(data)`
- Login: `login(data)`
- Get Profile: `getProfile()`
- Update Profile: `updateProfile(data)`
- Logout: `logout()`

### Task Service
- Get Tasks: `getTasks(params)`
- Create Task: `createTask(data)`
- Get Task: `getTask(id)`
- Update Task: `updateTask(id, data)`
- Delete Task: `deleteTask(id)`

## State Management

### AuthContext
- User data
- JWT token
- Login/logout functions
- Loading state
- Token persistence in localStorage

## Environment Variables

The frontend makes requests to `/api` which is proxied to `http://localhost:5000` via vite.config.js.

For production, set `REACT_APP_API_URL` environment variable.

## Building & Deployment

### Development
```bash
npm run dev
```

### Production
```bash
npm run build      # Creates dist/ folder
npm run preview    # Preview production build locally
```

### Docker
```bash
docker build -t task-manager-frontend .
docker run -p 3000:3000 task-manager-frontend
```

## Dependencies

- **react** - UI library
- **react-dom** - React DOM rendering
- **react-router-dom** - Client-side routing
- **bootstrap** - CSS framework
- **axios** - HTTP client

## Features

✅ User Authentication
- Register/Login/Logout
- JWT token management
- Protected routes
- Auto-logout on token expiration

✅ Task Management
- Create tasks with title, description, priority, due date
- Edit existing tasks
- Delete tasks with confirmation
- View task list

✅ Filtering & Search
- Search tasks by title/description
- Filter by status (pending, in-progress, completed)
- Filter by priority (low, medium, high)
- Combine multiple filters

✅ User Profile
- View profile information
- Edit name and bio
- Avatar display

✅ Responsive Design
- Mobile-friendly interface
- Bootstrap grid system
- Responsive navbar
- Mobile-optimized forms

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lazy loading of routes
- Optimized bundle size
- Fast refresh with Vite
- Service worker ready

## Security

- JWT token stored securely
- Protected routes
- Password validation
- HTTPS compatible
- CORS configured

## Support

For issues or questions, see the main [README.md](../README.md) or [SETUP_GUIDE.md](../SETUP_GUIDE.md).
