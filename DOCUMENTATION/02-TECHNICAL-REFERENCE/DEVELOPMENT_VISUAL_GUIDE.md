# 🎬 VISUAL DEVELOPMENT WORKFLOW

**Created:** 24 December 2025, IST  
**Last Updated:** 24 December 2025, 12:20 PM IST  

---

## 🏃 5-MINUTE QUICK START

```
┌─────────────────────────────────────────────────────────────┐
│ TERMINAL 1: Start Backend                                   │
├─────────────────────────────────────────────────────────────┤
│ $ cd trainerflow-pro/backend                                │
│ $ npm install                                               │
│ $ npm run dev                                               │
│                                                             │
│ ✓ Server running on http://localhost:5000                 │
│ ✓ MongoDB connected                                        │
└─────────────────────────────────────────────────────────────┘
        ↓
┌─────────────────────────────────────────────────────────────┐
│ TERMINAL 2: Start Frontend                                  │
├─────────────────────────────────────────────────────────────┤
│ $ cd trainerflow-pro/frontend                               │
│ $ npm install                                               │
│ $ npm run dev                                               │
│                                                             │
│ ✓ Listening on http://localhost:3000                      │
└─────────────────────────────────────────────────────────────┘
        ↓
┌─────────────────────────────────────────────────────────────┐
│ BROWSER: Open http://localhost:3000                         │
├─────────────────────────────────────────────────────────────┤
│ See your app running! Click buttons, fill forms, test.      │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 DEVELOPMENT CYCLE (Per Feature)

```
START: Pick a feature from ACTION_PLAN.md
│
├─→ READ SPEC
│   └─ Open PRD_MVP_v2.1.md
│      Find your feature (Auth, Search, Booking, etc.)
│      Read requirements
│
├─→ READ CODE EXAMPLES
│   └─ Open TECHNICAL_REQUIREMENTS_AND_STACK.md
│      Find relevant category (2 for backend, 1 for frontend)
│      Copy code examples
│
├─→ BUILD BACKEND
│   ├─ Edit backend/server.js
│   ├─ Add new endpoint
│   ├─ Test with Postman
│   └─ See response in terminal
│
├─→ BUILD FRONTEND
│   ├─ Create new component
│   ├─ Call backend API
│   ├─ See result in browser (http://localhost:3000)
│   └─ Test with real data
│
├─→ DEBUG (If something breaks)
│   ├─ Check backend terminal for errors
│   ├─ Check browser console (F12)
│   ├─ Check MongoDB Compass (data in database?)
│   └─ Fix and test again
│
├─→ VERIFY
│   ├─ Test happy path (everything works)
│   ├─ Test sad path (error handling)
│   ├─ Check database (MongoDB Compass)
│   └─ Commit to Git
│
└─→ UPDATE PROGRESS
    └─ Update COMPLETION_STATUS.md
       Mark feature as done
       Move to next feature
```

---

## 🛠️ TOOLS YOU'LL USE

```
┌──────────────────────────────────────────────────────────────┐
│ VS CODE (Code Editor)                                        │
├──────────────────────────────────────────────────────────────┤
│ ├─ Edit backend/server.js          (write API endpoints)    │
│ ├─ Edit frontend/components/*.tsx  (write UI forms)         │
│ ├─ Terminal                        (run npm commands)       │
│ └─ F5 Debugger                     (step through code)      │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│ POSTMAN (API Testing)                                        │
├──────────────────────────────────────────────────────────────┤
│ └─ Test backend endpoints WITHOUT frontend                  │
│    ├─ Create request to http://localhost:5000/auth/signup  │
│    ├─ Fill body with JSON                                  │
│    └─ Click Send → See response (200 OK or 500 error)      │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│ MONGODB COMPASS (Database GUI)                               │
├──────────────────────────────────────────────────────────────┤
│ └─ See data stored in MongoDB                               │
│    ├─ db.users → see all users created                     │
│    ├─ db.trainers → see all trainers                       │
│    └─ db.sessions → see all bookings                       │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│ BROWSER (Frontend Testing)                                   │
├──────────────────────────────────────────────────────────────┤
│ ├─ http://localhost:3000              (see your UI)         │
│ ├─ F12 Network tab                    (see API calls)       │
│ ├─ F12 Console tab                    (see errors)          │
│ └─ F12 Application tab                (see localStorage)    │
└──────────────────────────────────────────────────────────────┘
```

---

## 📍 TESTING A SINGLE FEATURE (Auth)

### Step 1️⃣: Backend Endpoint (Postman)

```
Postman Request:
┌─────────────────────────────────────────┐
│ POST http://localhost:5000/auth/signup  │
├─────────────────────────────────────────┤
│ Body (JSON):                            │
│ {                                       │
│   "email": "test@example.com",         │
│   "password": "Test123",                │
│   "name": "Test User"                   │
│ }                                       │
└─────────────────────────────────────────┘
        ↓ Click Send
Response:
┌─────────────────────────────────────────┐
│ 200 OK                                  │
│ {                                       │
│   "token": "eyJhbGc...",               │
│   "user": {                             │
│     "id": "507f1f77bcf86cd799439011",  │
│     "email": "test@example.com",       │
│     "name": "Test User"                 │
│   }                                     │
│ }                                       │
└─────────────────────────────────────────┘
✅ BACKEND WORKS!
```

### Step 2️⃣: MongoDB Data (Compass)

```
MongoDB Compass:
Database: trainerflow
Collection: users

Document 1:
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "email": "test@example.com",
  "password": "$2b$10$...",  (hashed)
  "name": "Test User",
  "createdAt": ISODate("2025-12-24T...")
}

✅ DATA STORED!
```

### Step 3️⃣: Frontend Form (Browser)

```
Browser (http://localhost:3000):

┌──────────────────────────────┐
│ Sign Up                      │
├──────────────────────────────┤
│ [Name: Test User          ]  │
│ [Email: test@example.com  ]  │
│ [Password: Test123        ]  │
│ [    Sign Up Button       ]  │
└──────────────────────────────┘
        ↓ Click Sign Up
Response in UI:
┌──────────────────────────────────────┐
│ ✅ Signup successful!                │
│ Token: eyJhbGc...                   │
└──────────────────────────────────────┘

Check browser F12 → Application → localStorage:
{
  "token": "eyJhbGc..."
}

✅ FRONTEND WORKS!
✅ END-TO-END WORKS!
```

---

## 🔄 DATA FLOW (Auth Feature)

```
Browser (http://localhost:3000)
│
├─ User clicks "Sign Up"
├─ Form data: { email, password, name }
│
↓ (Frontend sends HTTP POST)

Backend API (http://localhost:5000)
│
├─ Receives request
├─ Validates email/password
├─ Hashes password with bcryptjs
├─ Creates User in MongoDB
│
↓ (Backend sends HTTP response)

MongoDB
│
├─ Stores: { _id, email, password, name, createdAt }
│
↓ (Returns to backend)

Backend API
│
├─ Generates JWT token
├─ Returns: { token, user }
│
↓ (Sends response to frontend)

Browser (http://localhost:3000)
│
├─ Receives response
├─ Stores token in localStorage
├─ Shows success message ✅
├─ Can now make authenticated requests
│
✅ COMPLETE CYCLE!
```

---

## 🎯 FEATURE-BY-FEATURE CHECKLIST

### ✅ Week 1: Authentication
```
BEFORE YOU START:
┌─────────────────────────────────────────────┐
│ ✓ Backend running: npm run dev              │
│ ✓ Frontend running: npm run dev             │
│ ✓ MongoDB running (local or Atlas)         │
│ ✓ Postman installed                        │
│ ✓ MongoDB Compass installed                │
└─────────────────────────────────────────────┘

WHILE BUILDING:
┌─────────────────────────────────────────────┐
│ Code                 | Test With             │
│──────────────────────┼──────────────────────│
│ backend/User.js      | MongoDB Compass      │
│ backend/server.js    | Postman              │
│ frontend/LoginForm   | Browser (localhost)  │
│ frontend/auth store  | Browser Console (F12)│
└─────────────────────────────────────────────┘

VERIFY WORKING:
┌─────────────────────────────────────────────┐
│ [x] Can signup with Postman                │
│ [x] User appears in MongoDB                │
│ [x] Can signup with browser form           │
│ [x] Token stored in localStorage           │
│ [x] Can login with credentials             │
│ [x] Refresh page, still logged in          │
└─────────────────────────────────────────────┘
```

### 📝 Week 2: Trainer Discovery (Same pattern)
```
Same tools, same flow:
  Postman → Test search endpoint
  MongoDB → See trainers
  Browser → See search UI
  
SUCCESS: Can search trainers, see results
```

### 💳 Week 3: Booking + Payments
```
Same tools, with Razorpay sandbox:
  Postman → Test booking endpoint
  MongoDB → See bookings
  Razorpay Sandbox → Test payment
  Browser → See booking form, pay
  
SUCCESS: Can book session, Razorpay charges ₹0 (sandbox)
```

### 💬 Week 4: Chat
```
New tool: Browser × 2 (test real-time)
  Terminal 1 → Backend (Socket.io running)
  Browser 1 → Trainer chat window
  Browser 2 → Customer chat window
  Send message Browser 1 → See in Browser 2 (real-time!)
  
SUCCESS: Messages send/receive instantly
```

---

## 📊 PROGRESS DASHBOARD

Track your progress as you build:

```
Week 1 (Auth):           [████████░░░░░░░░░░░░] 40%
Week 2 (Discovery):      [░░░░░░░░░░░░░░░░░░░░] 0%
Week 3 (Booking+Pay):    [░░░░░░░░░░░░░░░░░░░░] 0%
Week 4 (Chat):           [░░░░░░░░░░░░░░░░░░░░] 0%
Week 5 (Frontend):       [░░░░░░░░░░░░░░░░░░░░] 0%
Week 6 (Integration):    [░░░░░░░░░░░░░░░░░░░░] 0%
Week 7 (Testing):        [░░░░░░░░░░░░░░░░░░░░] 0%
─────────────────────────────────────────────────────
TOTAL:                   [████░░░░░░░░░░░░░░░░] 17%

Next: Continue Auth → Search
```

---

## 🚨 COMMON ERRORS & HOW TO FIX

```
ERROR: "Cannot GET /auth/signup"
FIX: Backend endpoint doesn't exist
    → Check backend/server.js has app.post('/auth/signup')
    → Restart backend (npm run dev)
    → Try Postman again

ERROR: "MongoError: connect ECONNREFUSED"
FIX: MongoDB not running
    → Start MongoDB: mongod (local) or check Atlas connection
    → Restart backend
    → Try again

ERROR: "CORS error: Cross origin request blocked"
FIX: Frontend can't call backend
    → Add to backend: app.use(cors())
    → Restart backend
    → Try browser again

ERROR: "Unexpected token < in JSON at position 0"
FIX: Backend returning HTML (error page) instead of JSON
    → Check backend error logs
    → Usually means server crashed or endpoint not found
    → Fix backend, restart, try again

ERROR: "Token is invalid or expired"
FIX: JWT token problem
    → Check .env has JWT_SECRET
    → Token might be old, logout and login again
    → Or check that token is sent in request headers
```

---

## ✨ YOU'RE READY!

You now know:
✅ How to setup backend + frontend  
✅ How to run both servers  
✅ How to test with Postman  
✅ How to see data in MongoDB  
✅ How to develop a feature  
✅ How to test end-to-end  

**NEXT**: Follow [DEVELOPMENT_START.md](DEVELOPMENT_START.md) Step-by-Step!

---

**Questions?** Refer back to:
- [TECHNICAL_REQUIREMENTS_AND_STACK.md](TECHNICAL_REQUIREMENTS_AND_STACK.md) - Code examples
- [PRD_MVP_v2.1.md](../../01-PRODUCT-SPECIFICATION/PRD_MVP_v2.1.md) - Feature specs
- [ACTION_PLAN.md](../../04-PROJECT-MANAGEMENT/ACTION_PLAN.md) - Weekly checklist
