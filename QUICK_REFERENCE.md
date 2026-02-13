# Testing Quick Reference Card

## 🚀 Start Testing (Copy & Paste)

### Terminal 1: Start Backend
```bash
cd "c:\Users\Deepak Chaudhary\Downloads\frontend assign\backend"
npm install
npm run dev
```
**Wait for:** "Server is running on port 5000" ✅

---

### Terminal 2: Start Frontend
```bash
cd "c:\Users\Deepak Chaudhary\Downloads\frontend assign\frontend"
npm install
npm run dev
```
**Wait for:** "Local: http://localhost:3000/" ✅

---

## 🌐 Access Application

**Frontend:** http://localhost:3000
**Backend API:** http://localhost:5000

---

## 📋 Testing Sequence (5 minutes)

### 1. Register New Account
- Go to http://localhost:3000
- Click "Register"
- Enter:
  - Name: `John Doe`
  - Email: `john@example.com`
  - Password: `password123`
  - Confirm: `password123`
- Click "Register"
- ✅ Should see Dashboard

### 2. Create Task
- Click "+ New Task"
- Fill in:
  - Title: `Complete Project`
  - Description: `Finish React app`
  - Priority: `High`
  - Due Date: `2024-03-01`
- Click "Create Task"
- ✅ Task appears in list

### 3. Edit Task
- Click "Edit" on task
- Change Status to `In Progress`
- Click "Update Task"
- ✅ Status updated in card

### 4. Test Search
- Type "Project" in search box
- ✅ Only matching tasks show
- Clear search
- ✅ All tasks reappear

### 5. Test Filters
- Click Status dropdown → "in-progress"
- ✅ Only that status shows
- Click Priority dropdown → "high"
- ✅ Only that priority shows

### 6. View Profile
- Click "Profile" button
- ✅ See user info and avatar

### 7. Delete Task (Optional)
- Click "Delete" on any task
- Confirm deletion
- ✅ Task removed

### 8. Logout
- Click "Logout"
- ✅ Redirected to Login page

### 9. Login Again
- Email: `john@example.com`
- Password: `password123`
- ✅ All tasks still there (data persists)

---

## 🔌 Postman API Testing (5 minutes)

### Setup
1. Open Postman
2. Click "Import"
3. Select: `postman_collection.json`
4. ✅ Collection loaded

### Test Each Endpoint

**1. Register (POST)**
```
Collections → Task Manager API → Authentication → Register
Send → ✅ 201 Created, token returned
```

**2. Login (POST)**
```
Collections → Task Manager API → Authentication → Login
Send → ✅ 200 OK, token returned
```

**3. Get Profile (GET)**
```
Add Bearer token first ⬇️
```

### Add Bearer Token
1. Go to collection variables
2. Set `token` = paste JWT from register/login response
3. All endpoints now include token ✅

**4. Create Task (POST)**
```
Tasks → Create Task → Send
✅ 201 Created, task returned
```

**5. Get All Tasks (GET)**
```
Tasks → Get All Tasks → Send
✅ 200 OK, array of tasks returned
```

**6. Update Task (PUT)**
```
Tasks → Update Task
Replace TASK_ID in URL
Send → ✅ 200 OK, updated task returned
```

**7. Delete Task (DELETE)**
```
Tasks → Delete Task
Replace TASK_ID in URL
Send → ✅ 200 OK, success message returned
```

---

## ✅ Expected Test Results

| Test | Expected Result |
|------|-----------------|
| Register | 201, Token + User data |
| Login | 200, Token + User data |
| Create Task | 201, Task with ID |
| Get Tasks | 200, Array of tasks |
| Update Task | 200, Updated task |
| Delete Task | 200, Success message |
| Profile | 200, User data |
| Edit Profile | 200, Updated user |

---

## 🎯 Status Codes

- **200** = OK ✅
- **201** = Created ✅
- **400** = Bad request ❌
- **401** = Unauthorized (token missing/invalid) ❌
- **404** = Not found ❌
- **500** = Server error ❌

---

## 📱 Test on Mobile

1. On same network, find your PC IP:
   ```bash
   ipconfig
   ```
   Look for IPv4 Address (e.g., 192.168.1.100)

2. On mobile browser:
   ```
   http://192.168.1.100:3000
   ```

3. Test on smaller screen ✅

---

## 🐛 Quick Fixes

| Problem | Solution |
|---------|----------|
| Backend won't start | `npm install` in backend folder |
| Port in use | Change PORT in .env or kill process |
| MongoDB not connecting | Start MongoDB service or use MongoDB Atlas |
| Frontend can't reach backend | Ensure backend running on 5000 |
| CORS error | Check if backend running, refresh page |
| Token not working | Copy token again, clear browser cache |

---

## 📚 Documentation to Review

After testing:

1. **PROJECT_SUMMARY.md** - Complete overview (10 min)
2. **API_REFERENCE.md** - Endpoint details (5 min)
3. **SCALABILITY.md** - Scaling strategies (10 min)
4. **DEPLOYMENT.md** - Deploy to cloud (20 min)

---

## 🎉 Success Checklist

- [ ] Backend running on 5000
- [ ] Frontend running on 3000
- [ ] Can register user
- [ ] Can create tasks
- [ ] Can edit tasks
- [ ] Can search tasks
- [ ] Can filter tasks
- [ ] Can delete tasks
- [ ] Can logout
- [ ] Can login again
- [ ] Postman import successful
- [ ] All API endpoints tested
- [ ] Get proper status codes
- [ ] Mobile responsive
- [ ] No console errors

---

## ⏱️ Time Breakdown

| Step | Time |
|------|------|
| Backend setup | 2 min |
| Frontend setup | 2 min |
| Manual testing | 5 min |
| Postman testing | 5 min |
| **Total** | **~15 minutes** |

---

**Ready? Let's go! 🚀**

1. Open two terminals
2. Run backend: `npm run dev`
3. Run frontend: `npm run dev`
4. Go to http://localhost:3000
5. Start testing!
