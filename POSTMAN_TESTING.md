# Postman Testing - Complete Walkthrough

## 📥 Import Collection (2 minutes)

### Step 1: Open Postman
1. Launch **Postman** application
2. You should see the main interface

### Step 2: Import Collection
1. Click **"Import"** button (top-left area)
2. Select **"File"** tab
3. Browse and select: `postman_collection.json`
   - Location: `c:\Users\Deepak Chaudhary\Downloads\frontend assign\postman_collection.json`
4. Click **"Import"** button
5. ✅ You should see "Task Manager API" in left panel

---

## 🔐 Authenticate (3 minutes)

### Step 3: Set Up Bearer Token

**Option A: Get Token from Register**

1. In Postman, find: **Collections** → **Task Manager API** → **Authentication** → **Register**
2. Click the request
3. Body shows:
   ```json
   {
     "name": "John Doe",
     "email": "john@example.com",
     "password": "password123",
     "passwordConfirm": "password123"
   }
   ```
4. Click **"Send"** button
5. Response appears below with:
   ```json
   {
     "success": true,
     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
     "user": { ... }
   }
   ```
6. **Copy the entire token** (the long string after "token": ")

### Step 4: Save Token to Variable

1. Click **"Collections"** tab on left
2. Right-click **"Task Manager API"** → **"Edit"**
3. Go to **"Variables"** tab
4. Find row with variable name: **"token"**
5. In **"Current Value"** field, paste your JWT token
6. Click **"Save"** button
7. ✅ Token is now set for all requests

---

## 🧪 Test All Endpoints

### Authentication Endpoints

#### 1️⃣ Register User

**Path:** Authentication → Register

**Request Details:**
- Method: **POST**
- URL: `http://localhost:5000/api/auth/register`
- Body (JSON):
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "passwordConfirm": "password123"
  }
  ```

**How to Test:**
1. Click the Register request
2. Review the body (already filled)
3. Click **"Send"** button
4. Check **Response** section below

**Expected Response:**
```json
{
  "success": true,
  "token": "eyJhbGc...",
  "user": {
    "id": "507f1f77bcf...",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "https://api.dicebear.com/..."
  }
}
```

**Status Code:** ✅ **201 Created**

---

#### 2️⃣ Login User

**Path:** Authentication → Login

**Request Details:**
- Method: **POST**
- URL: `http://localhost:5000/api/auth/login`
- Body (JSON):
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

**How to Test:**
1. Click Login request
2. Click **"Send"** button
3. Check response

**Expected Response:**
```json
{
  "success": true,
  "token": "eyJhbGc...",
  "user": { ... }
}
```

**Status Code:** ✅ **200 OK**

**⚠️ Note:** Use same token or register with different email

---

#### 3️⃣ Get User Profile

**Path:** Authentication → Get Profile

**Request Details:**
- Method: **GET**
- URL: `http://localhost:5000/api/auth/profile`
- Headers: **Authorization: Bearer {token}** (automatic)

**How to Test:**
1. Make sure token is set (see Step 4 above)
2. Click Get Profile request
3. Click **"Send"** button

**Expected Response:**
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf...",
    "name": "John Doe",
    "email": "john@example.com",
    "bio": "",
    "avatar": "https://...",
    "createdAt": "2024-01-15T...",
    "updatedAt": "2024-01-15T..."
  }
}
```

**Status Code:** ✅ **200 OK**

---

#### 4️⃣ Update User Profile

**Path:** Authentication → Update Profile

**Request Details:**
- Method: **PUT**
- URL: `http://localhost:5000/api/auth/profile`
- Headers: **Authorization: Bearer {token}** (automatic)
- Body (JSON):
  ```json
  {
    "name": "Jane Doe",
    "bio": "I love coding!",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=custom"
  }
  ```

**How to Test:**
1. Click Update Profile request
2. Review body (can modify if desired)
3. Click **"Send"** button

**Expected Response:**
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf...",
    "name": "Jane Doe",
    "email": "john@example.com",
    "bio": "I love coding!",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=custom",
    "createdAt": "2024-01-15T...",
    "updatedAt": "2024-01-15T12:30:00..."
  }
}
```

**Status Code:** ✅ **200 OK**

---

### Task Endpoints

#### 5️⃣ Get All Tasks

**Path:** Tasks → Get All Tasks

**Request Details:**
- Method: **GET**
- URL: `http://localhost:5000/api/tasks`
- Headers: **Authorization: Bearer {token}** (automatic)

**How to Test:**
1. Click Get All Tasks request
2. Click **"Send"** button

**Expected Response:**
```json
{
  "success": true,
  "count": 0,
  "tasks": []
}
```

**Status Code:** ✅ **200 OK**

**Note:** Empty array if no tasks created yet

---

#### 6️⃣ Create Task

**Path:** Tasks → Create Task

**Request Details:**
- Method: **POST**
- URL: `http://localhost:5000/api/tasks`
- Headers: **Authorization: Bearer {token}** (automatic)
- Body (JSON):
  ```json
  {
    "title": "Complete project assignment",
    "description": "Finish the full-stack web application",
    "priority": "high",
    "dueDate": "2024-12-31"
  }
  ```

**How to Test:**
1. Click Create Task request
2. Review/modify body if desired
3. Click **"Send"** button
4. **📌 IMPORTANT: Copy the task `_id` from response** (you'll need it for next requests)

**Expected Response:**
```json
{
  "success": true,
  "task": {
    "_id": "507f1f77bcf86cd799439012",  👈 COPY THIS
    "title": "Complete project assignment",
    "description": "Finish the full-stack web application",
    "status": "pending",
    "priority": "high",
    "user": "507f1f77bcf86cd799439011",
    "dueDate": "2024-12-31T00:00:00.000Z",
    "createdAt": "2024-01-15T11:00:00.000Z",
    "updatedAt": "2024-01-15T11:00:00.000Z"
  }
}
```

**Status Code:** ✅ **201 Created**

---

#### 7️⃣ Get Single Task

**Path:** Tasks → Get Task by ID

**Request Details:**
- Method: **GET**
- URL: `http://localhost:5000/api/tasks/TASK_ID`
- Headers: **Authorization: Bearer {token}** (automatic)

**How to Test:**
1. From previous Create response, copy the `_id` value
2. Click Get Task by ID request
3. In URL bar, replace `TASK_ID` with your copied ID
   - Example: `/api/tasks/507f1f77bcf86cd799439012`
4. Click **"Send"** button

**Expected Response:**
```json
{
  "success": true,
  "task": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Complete project assignment",
    ...
  }
}
```

**Status Code:** ✅ **200 OK**

---

#### 8️⃣ Update Task

**Path:** Tasks → Update Task

**Request Details:**
- Method: **PUT**
- URL: `http://localhost:5000/api/tasks/TASK_ID`
- Headers: **Authorization: Bearer {token}** (automatic)
- Body (JSON):
  ```json
  {
    "title": "Updated task title",
    "status": "in-progress",
    "priority": "medium",
    "description": "Updated description"
  }
  ```

**How to Test:**
1. Replace `TASK_ID` in URL with your task's `_id`
2. Review/modify body (can change all fields)
3. Click **"Send"** button

**Expected Response:**
```json
{
  "success": true,
  "task": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Updated task title",
    "status": "in-progress",
    "priority": "medium",
    "description": "Updated description",
    ...
    "updatedAt": "2024-01-15T12:30:00.000Z"  👈 Recent timestamp
  }
}
```

**Status Code:** ✅ **200 OK**

---

#### 9️⃣ Delete Task

**Path:** Tasks → Delete Task

**Request Details:**
- Method: **DELETE**
- URL: `http://localhost:5000/api/tasks/TASK_ID`
- Headers: **Authorization: Bearer {token}** (automatic)

**How to Test:**
1. Create another test task (repeat Step 6)
2. Copy its `_id`
3. Click Delete Task request
4. Replace `TASK_ID` in URL with the copied ID
5. Click **"Send"** button

**Expected Response:**
```json
{
  "success": true,
  "message": "Task deleted"
}
```

**Status Code:** ✅ **200 OK**

**Verification:** Get All Tasks again - should have one less task

---

## ✅ Complete Testing Checklist

Mark as you go:

### Authentication
- [ ] Register returns 201 + token
- [ ] Login returns 200 + token
- [ ] Get Profile returns 200 + user data
- [ ] Update Profile returns 200 + updated user

### Tasks - CRUD
- [ ] Get All Tasks returns 200 + array
- [ ] Create Task returns 201 + task with _id
- [ ] Get Single Task returns 200 + task
- [ ] Update Task returns 200 + updated task
- [ ] Delete Task returns 200 + success message

### Data Validation
- [ ] Can't login with wrong password (401)
- [ ] Can't access profile without token (401)
- [ ] Task status changes propagate (in-progress appears)
- [ ] Task priority changes work (medium appears)
- [ ] Task title updates persist

### Filters & Search (when implemented)
- [ ] Get Tasks with ?status=pending works
- [ ] Get Tasks with ?priority=high works
- [ ] Get Tasks with ?search=text works
- [ ] Combined filters work

---

## 🔍 Understanding Response Codes

| Code | Meaning | Example |
|------|---------|---------|
| **200** | OK | Successfully retrieved data |
| **201** | Created | Task created successfully |
| **400** | Bad Request | Invalid input, missing fields |
| **401** | Unauthorized | Missing/invalid token |
| **404** | Not Found | Task ID doesn't exist |
| **500** | Server Error | Backend problem |

---

## 🎯 Testing Tips

1. **Always copy token between registers**
   - Each email can only register once
   - Use different emails: john1@, john2@, etc.

2. **Save Task IDs**
   - Keep IDs handy for get/update/delete tests
   - Or create fresh tasks for each test

3. **Check Response Time**
   - Usually < 100ms for local testing
   - Indicates good performance

4. **Look at Headers Tab**
   - Verify Content-Type: application/json
   - Verify Bearer token in Authorization

5. **Use Pre-request Script** (Advanced)
   - Automatically set variables
   - Already configured in this collection

---

## 🐛 Common Testing Issues

### Token Not Working
```
Error: "Not authorized to access this route"
```
**Solution:**
1. Go to Collection Variables
2. Re-paste token from latest response
3. Close and re-open request
4. Try again

### Task ID Not Found
```
Error: "Task not found"
```
**Solution:**
1. Create a fresh task first
2. Copy the `_id` from response
3. Replace TASK_ID in URLs
4. Try again

### CORS Error
```
Error: Access denied by CORS
```
**Solution:**
1. Verify backend is running on 5000
2. Check backend has CORS enabled
3. Refresh Postman
4. Try again

---

## 📊 Sample Testing Session

**Sequence to follow:**

1. **Register User** → Get token
2. **Set Token** in variables
3. **Get Profile** → Verify user created
4. **Update Profile** → Change name, verify
5. **Create Task** → Get task ID
6. **Get All Tasks** → Verify count = 1
7. **Get Single Task** → Verify using ID
8. **Update Task** → Change status
9. **Create Another Task** → Different title
10. **Get All Tasks** → Verify count = 2
11. **Delete One Task** → Verify ID
12. **Get All Tasks** → Verify count = 1

---

## ✨ Success Indicators

✅ **All endpoints responding correctly**
✅ **Status codes are 2xx (success range)**
✅ **Responses have "success": true**
✅ **Data persists across requests**
✅ **Token working for all protected routes**

---

**You're ready to test all API endpoints! 🚀**

Start with Register, then follow the sequence above.
