# Local Testing Guide - Quick Start

## 🎯 Complete Testing Workflow (15 minutes)

This guide walks you through testing the entire application locally.

---

## ✅ Pre-Test Checklist

Before starting, verify you have:
- [ ] Node.js v14+ installed (`node --version`)
- [ ] MongoDB running (local or Atlas)
- [ ] Two terminal windows ready
- [ ] Postman installed (for API testing)
- [ ] Text editor for .env files

---

## 🔧 Step 1: Backend Setup & Start (3 minutes)

### 1.1 Configure Backend

```bash
cd backend

# Install dependencies
npm install

# Copy environment template
copy .env.example .env

# Edit .env file with these values:
```

**Backend .env Configuration:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=test_secret_key_12345
NODE_ENV=development
```

**For MongoDB Atlas (Cloud):**
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/taskmanager
JWT_SECRET=test_secret_key_12345
NODE_ENV=development
```

### 1.2 Start Backend Server

```bash
# In backend directory
npm run dev
```

**Expected Output:**
```
Server is running on port 5000
MongoDB connected
```

✅ **Backend is ready when you see these messages!**

---

## 🎨 Step 2: Frontend Setup & Start (3 minutes)

### 2.1 Setup Frontend

**Open a NEW terminal window**

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Expected Output:**
```
Local:    http://localhost:3000/
```

✅ **Frontend is ready when you see the local URL!**

---

## 🧪 Step 3: Manual Application Testing (5 minutes)

### 3.1 Test User Registration

1. Open browser: http://localhost:3000
2. You'll see the **Login** page
3. Click **"Register"** link
4. Fill in form:
   - Name: John Doe
   - Email: john@example.com
   - Password: password123
   - Confirm Password: password123
5. Click **"Register"** button
6. ✅ You should be **automatically logged in** and redirected to **Dashboard**

### 3.2 Test Task Creation (Create)

1. On Dashboard, click **"+ New Task"** button
2. Fill in task form:
   - Title: Complete Project Assignment
   - Description: Finish the React application
   - Priority: High
   - Due Date: 2024-03-01
3. Click **"Create Task"** button
4. ✅ Task should appear in the task list below

### 3.3 Test Task Viewing (Read)

1. Created task is visible as a **card** in the grid
2. Card shows:
   - ✅ Task title
   - ✅ Description
   - ✅ Status badge (pending)
   - ✅ Priority badge (high)
   - ✅ Due date
   - ✅ Edit & Delete buttons

### 3.4 Test Task Update (Update)

1. Click **"Edit"** button on the task card
2. Edit form appears at top with:
   - Current task details pre-filled
3. Change:
   - Status: pending → **in-progress**
   - Priority: high → **medium**
   - Title: Add " (In Progress)"
4. Click **"Update Task"** button
5. Click **"Cancel"** to close form
6. ✅ Task card should reflect these changes

### 3.5 Test Task Deletion (Delete)

1. Create a **new test task** (repeat 3.2)
   - Title: "Delete Me"
2. Click **"Delete"** button on this task
3. Confirm deletion in popup
4. ✅ Task should disappear from list

### 3.6 Test Search Functionality

1. Create a few test tasks with different titles:
   - "Complete Report"
   - "Review Code"
   - "Fix Bug"
2. In search box, type: **"Report"**
3. ✅ Only "Complete Report" should show
4. Clear search box
5. ✅ All tasks should reappear

### 3.7 Test Filtering by Status

1. Ensure you have tasks in different statuses:
   - Task 1: pending
   - Task 2: in-progress
   - Task 3: completed
   
2. In **Status** filter, select: **"in-progress"**
3. ✅ Only in-progress tasks show
4. Select **"completed"**
5. ✅ Only completed tasks show
6. Select **"All Status"**
7. ✅ All tasks reappear

### 3.8 Test Filtering by Priority

1. In **Priority** filter, select: **"high"**
2. ✅ Only high priority tasks show
3. Select **"low"**
4. ✅ Only low priority tasks show
5. Select **"All Priority"**
6. ✅ All tasks reappear

### 3.9 Test Profile Management

1. Click **"Profile"** button in navbar
2. Modal should show:
   - ✅ User avatar
   - ✅ User name
   - ✅ User email
   - ✅ Edit Profile button
3. Click **"Edit Profile"**
4. Change name to: "Updated Name"
5. Add bio: "I'm testing this app!"
6. Click **"Save"**
7. ✅ Page should reload with updated profile
8. Click Profile again to verify changes

### 3.10 Test Logout

1. Click **"Logout"** button in navbar
2. ✅ You should be redirected to **Login** page
3. Try to access http://localhost:3000/dashboard
4. ✅ Should redirect back to login (protected route works!)

### 3.11 Test Login with Existing Account

1. On Login page, enter:
   - Email: john@example.com
   - Password: password123
2. Click **"Login"** button
3. ✅ You should be logged in and see previous tasks

---

## 🔌 Step 4: API Testing with Postman (5 minutes)

### 4.1 Import Postman Collection

1. Open **Postman**
2. Click **"Import"** button
3. Select file: [`postman_collection.json`](../postman_collection.json)
4. ✅ Collection "Task Manager API" should be imported

### 4.2 Register via API

1. Go to **Authentication** → **Register**
2. Request body is pre-filled with:
   ```json
   {
     "name": "John Doe",
     "email": "john@example.com",
     "password": "password123",
     "passwordConfirm": "password123"
   }
   ```
3. Click **"Send"** button
4. ✅ Response should be 201 with JWT token

**Response Example:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### 4.3 Set Bearer Token

1. Copy the `token` from register response
2. Go to **Collections** → **Task Manager API** → **Variables**
3. Set variable: `token` = paste your JWT token
4. Click **"Save"**

### 4.4 Test Each Endpoint

**1. Get Profile**
- Go to **Authentication** → **Get Profile**
- Click **"Send"**
- ✅ Should return user data

**2. Update Profile**
- Go to **Authentication** → **Update Profile**
- Click **"Send"**
- ✅ Should return updated user data

**3. Create Task**
- Go to **Tasks** → **Create Task**
- Click **"Send"**
- ✅ Should return 201 with task data
- **Copy the task ID** for next requests

**4. Get All Tasks**
- Go to **Tasks** → **Get All Tasks**
- Click **"Send"**
- ✅ Should return array of tasks

**5. Get Single Task**
- Go to **Tasks** → **Get Task by ID**
- Replace **TASK_ID** in URL with copied ID
- Click **"Send"**
- ✅ Should return single task

**6. Update Task**
- Go to **Tasks** → **Update Task**
- Replace **TASK_ID** with copied ID
- Click **"Send"**
- ✅ Should return updated task

**7. Delete Task**
- Go to **Tasks** → **Delete Task**
- Replace **TASK_ID** with task ID
- Click **"Send"**
- ✅ Should return success message

---

## 📊 Testing Summary Checklist

Mark off as you complete each test:

### Frontend UI Testing
- [ ] User Registration works
- [ ] User Login works
- [ ] Dashboard displays after login
- [ ] Create Task works
- [ ] Task appears in list
- [ ] Edit Task works
- [ ] Search filters tasks correctly
- [ ] Status filter works
- [ ] Priority filter works
- [ ] Delete Task works
- [ ] Profile view works
- [ ] Profile edit works
- [ ] Logout redirects to login
- [ ] Protected routes work

### API Testing (Postman)
- [ ] Register endpoint (POST)
- [ ] Login endpoint (POST)
- [ ] Get Profile endpoint (GET)
- [ ] Update Profile endpoint (PUT)
- [ ] Get All Tasks endpoint (GET)
- [ ] Create Task endpoint (POST)
- [ ] Get Single Task endpoint (GET)
- [ ] Update Task endpoint (PUT)
- [ ] Delete Task endpoint (DELETE)

### Authentication
- [ ] JWT token generated on register
- [ ] JWT token generated on login
- [ ] Token used in protected routes
- [ ] Token auto-injected in API calls
- [ ] Invalid token rejected
- [ ] Expired token handling ready

### Data Persistence
- [ ] Tasks saved to database
- [ ] User data saved to database
- [ ] Data persists after logout/login
- [ ] Updates reflected immediately

### Responsive Design
- [ ] Desktop view works (full screen)
- [ ] Tablet view works (resize to 768px)
- [ ] Mobile view works (resize to 375px)
- [ ] All buttons clickable on mobile
- [ ] Forms readable on mobile

---

## 🐛 Troubleshooting

### Backend Won't Start

**Error: "Cannot find module"**
```bash
cd backend
npm install
```

**Error: "Port 5000 already in use"**
```bash
# Windows: Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change port in .env
PORT=5001
```

**Error: "MongoDB connection failed"**
- Check if MongoDB is running
- Verify connection string in .env
- For MongoDB Atlas: Check IP whitelist in Atlas dashboard
- Try connection string: `mongodb://localhost:27017/taskmanager`

### Frontend Won't Start

**Error: "Port 3000 already in use"**
```bash
# Kill process or use different port
# In vite.config.js, change port to 3001
```

**Error: "Cannot connect to backend"**
- Ensure backend is running on port 5000
- Check proxy in vite.config.js
- Verify CORS is enabled in backend

### Login/Registration Issues

**"Invalid credentials" error**
- Check email/password in registration
- Ensure passwords match
- Try fresh browser (clear localStorage)
- Check browser console for errors

**Tasks not appearing**
- Verify you're logged in
- Check browser console for API errors
- Ensure backend is running
- Try refreshing page

---

## ✅ Success Criteria

Your application is working correctly if:

✅ All 14 UI tests pass
✅ All 9 API tests pass
✅ Authentication flows work
✅ CRUD operations complete
✅ Responsive design works on all sizes
✅ No errors in console

---

## 📝 Next Steps After Testing

1. **If all tests pass:**
   - Review documentation (PROJECT_SUMMARY.md)
   - Check scalability strategies (SCALABILITY.md)
   - Review API reference (API_REFERENCE.md)

2. **If issues found:**
   - Check troubleshooting section above
   - Review backend logs
   - Check browser console (F12)
   - Check Network tab in DevTools

3. **Ready to deploy:**
   - Follow DEPLOYMENT.md for your platform
   - Set up MongoDB Atlas if using cloud
   - Deploy backend and frontend
   - Update API URL in production

---

## 🎯 Quick Reference

| Task | Command |
|------|---------|
| Start Backend | `cd backend && npm run dev` |
| Start Frontend | `cd frontend && npm run dev` |
| Stop Server | `Ctrl + C` |
| Clear npm cache | `npm cache clean --force` |
| Reinstall deps | `rm -r node_modules && npm install` |

---

**You're all set for testing! 🚀**

Follow this guide step-by-step and you'll have a fully tested, working application!
