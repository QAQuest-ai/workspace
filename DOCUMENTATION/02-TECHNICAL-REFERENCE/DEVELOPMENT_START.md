# 🚀 DEVELOPMENT QUICK START GUIDE

**Created:** 24 December 2025, IST  
**Last Updated:** 24 December 2025, 12:20 PM IST  
**Goal:** Build, test, and see results for ONE feature  
**Time:** 30-45 minutes to first working feature  

---

## 🎯 WHAT YOU'LL BUILD FIRST

**Feature 1: User Authentication (Signup + Login)**

This is the foundation for everything. Once it works:
- ✅ Can create user accounts
- ✅ Can login/logout
- ✅ JWT tokens working
- ✅ Can build on top for other features

**Why first?**: Every other feature needs authenticated users. Build this, move to next.

---

## 📋 STEP-BY-STEP SETUP (30 minutes)

### STEP 1: Install Prerequisites (10 minutes)

Make sure you have:
```bash
✓ Node.js 18+ (https://nodejs.org)
✓ MongoDB (local or MongoDB Atlas cloud: https://www.mongodb.com/cloud/atlas)
✓ Git (https://git-scm.com)
✓ VS Code (https://code.visualstudio.com)
```

Check versions:
```bash
node --version        # Should be v18+
npm --version         # Should be 9+
git --version         # Any recent version
```

---

### STEP 2: Clone & Setup Folders (5 minutes)

```bash
# Navigate to project
cd c:\workspace\trainerflow-pro

# Backend: Install dependencies
cd backend
npm install

# Copy environment variables
copy .env.example .env
```

**Edit `backend/.env`**:
```
MONGODB_URI=mongodb://localhost:27017/trainerflow
JWT_SECRET=your-secret-key-here-change-in-production
PORT=5000
NODE_ENV=development
```

If using **MongoDB Atlas** (cloud):
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/trainerflow?retryWrites=true&w=majority
```

---

### STEP 3: Start Backend Server (5 minutes)

```bash
# In backend folder
npm run dev

# You should see:
# ✓ Server running on http://localhost:5000
# ✓ MongoDB connected
```

**Verify it's working**:
```bash
# Open new terminal, test endpoint:
curl http://localhost:5000/health

# Should return:
# {"status":"ok","timestamp":"2025-12-24T..."}
```

---

### STEP 4: Setup Frontend (5 minutes)

```bash
# Navigate to frontend
cd c:\workspace\trainerflow-pro\frontend

# Install dependencies
npm install

# Create environment file
echo NEXT_PUBLIC_API_URL=http://localhost:5000 > .env.local
```

---

### STEP 5: Start Frontend Server (5 minutes)

```bash
# In frontend folder
npm run dev

# You should see:
# ✓ Local:        http://localhost:3000
# ✓ Ready to handle requests
```

**Open in browser**: http://localhost:3000

---

## 🏗️ UNDERSTAND THE ARCHITECTURE

### Backend (Node.js + Express)

**Location**: `trainerflow-pro/backend/`

```
backend/
├── server.js               ← Main server file
├── package.json            ← Dependencies
├── .env                    ← Environment variables
├── .env.example            ← Template
└── models/
    ├── User.js            ← User schema (auth)
    ├── Trainer.js
    ├── Session.js
    ├── Payment.js
    ├── Chat.js
    ├── Rating.js
    └── Booking.js
```

**What it does**:
- Listens on `localhost:5000`
- Handles API requests (signup, login, search trainers, book sessions, etc.)
- Connects to MongoDB
- Issues JWT tokens

### Frontend (Next.js + React)

**Location**: `trainerflow-pro/frontend/`

```
frontend/
├── pages/                  ← Pages (signup, login, search, etc.)
├── components/             ← UI components
├── lib/
│   ├── api.ts             ← API client (calls backend)
│   ├── utils.ts           ← Helper functions
│   └── store/             ← Zustand state management
├── types/                 ← TypeScript interfaces
└── styles/                ← CSS (Tailwind)
```

**What it does**:
- Runs on `localhost:3000`
- Shows UI (forms, buttons, pages)
- Calls backend APIs
- Shows results to user

---

## 🔑 BUILDING YOUR FIRST FEATURE (Auth)

### PART 1: Backend - Add Signup Endpoint (10 minutes)

**File**: `backend/server.js`

Add these routes (refer to [TECHNICAL_REQUIREMENTS_AND_STACK.md](../../DOCUMENTATION/02-TECHNICAL-REFERENCE/TECHNICAL_REQUIREMENTS_AND_STACK.md) Category 2 for complete code):

```javascript
// Example: POST /auth/signup
app.post('/auth/signup', async (req, res) => {
  const { email, password, name } = req.body;
  
  // Hash password with bcryptjs
  const hashedPassword = await bcrypt.hash(password, 10);
  
  // Create user in MongoDB
  const user = await User.create({
    email,
    password: hashedPassword,
    name
  });
  
  // Generate JWT token
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
  
  res.json({ token, user: { id: user._id, email, name } });
});
```

**Test it with Postman**:
1. Open Postman (https://www.postman.com/downloads/)
2. Create POST request to: `http://localhost:5000/auth/signup`
3. Body (JSON):
```json
{
  "email": "test@example.com",
  "password": "TestPassword123",
  "name": "Test User"
}
```
4. Click Send → See response with token

---

### PART 2: Frontend - Add Signup Form (10 minutes)

**File**: `frontend/components/SignupForm.tsx`

```typescript
import { useState } from 'react';
import axios from 'axios';

export default function SignupForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSignup = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/signup`,
        { email, password, name }
      );
      
      setMessage(`✅ Signup successful! Token: ${response.data.token}`);
      localStorage.setItem('token', response.data.token);
    } catch (error) {
      setMessage(`❌ Error: ${error.response.data.message}`);
    }
  };

  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Sign Up</h1>
      
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-2 border mb-2"
      />
      
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full p-2 border mb-2"
      />
      
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full p-2 border mb-4"
      />
      
      <button
        onClick={handleSignup}
        className="w-full bg-blue-600 text-white p-2 rounded"
      >
        Sign Up
      </button>
      
      {message && <p className="mt-4 text-center">{message}</p>}
    </div>
  );
}
```

---

## 👀 SEE RESULTS (End-to-End)

### Workflow:

```
1. Browser (http://localhost:3000)
   ↓
2. User fills signup form
   ↓
3. Frontend calls API (http://localhost:5000/auth/signup)
   ↓
4. Backend creates user in MongoDB
   ↓
5. Backend returns JWT token
   ↓
6. Frontend shows success message
   ↓
7. Token saved in localStorage
```

### Testing:

**Terminal 1** (Backend running):
```
npm run dev
✓ Server running on http://localhost:5000
```

**Terminal 2** (Frontend running):
```
npm run dev
✓ Listening on http://localhost:3000
```

**Browser**:
1. Go to http://localhost:3000
2. See signup form
3. Fill in: name="John", email="john@example.com", password="Test123"
4. Click "Sign Up"
5. See: ✅ Signup successful! Token: eyJhbG...

**MongoDB** (verify data):
```bash
# Terminal 3
mongosh
> use trainerflow
> db.users.find()

# See your new user!
{
  "_id": ObjectId("..."),
  "name": "John",
  "email": "john@example.com",
  "password": "$2b$10$..." (hashed)
}
```

---

## 🔍 DEBUGGING & TESTING TOOLS

### 1. **Postman** (Test backend without frontend)
- Download: https://www.postman.com/downloads/
- Create requests to test endpoints
- See request/response details
- Save requests for later use

### 2. **MongoDB Compass** (View database)
- Download: https://www.mongodb.com/products/compass
- Connect to your MongoDB
- Browse users, trainers, sessions
- See exactly what's stored

### 3. **Browser DevTools** (Debug frontend)
- Press F12 in browser
- Network tab: See API calls
- Console tab: See errors
- Application tab: See localStorage

### 4. **VS Code Debugger** (Debug Node.js)
- Add breakpoints in backend code
- Step through code
- Inspect variables

---

## 📖 HOW TO BUILD NEXT FEATURES

**Week 1 Pattern** (applies to all features):

```
MONDAY:
1. Read PRD_MVP_v2.1.md (what to build)
2. Read TECHNICAL_REQUIREMENTS_AND_STACK.md Category 2
3. Build backend endpoints (Postman test)

TUESDAY:
1. Build frontend components
2. Connect frontend to backend
3. Test end-to-end in browser

WEDNESDAY:
1. Bug fixes
2. Edge case testing
3. Database verification (MongoDB Compass)

THURSDAY:
1. Code review
2. Refactor if needed
3. Document code

FRIDAY:
1. Full feature test
2. Update COMPLETION_STATUS.md
3. Ready for next feature
```

---

## 🎯 WEEK 1 FEATURES TO BUILD (Order)

```
Week 1: Auth Foundation
├─ [x] Backend: User schema + signup/login endpoints
├─ [x] Frontend: Signup/login forms
├─ [x] Frontend: JWT token storage
└─ [x] Test: Postman + browser

Week 2: Trainer Discovery
├─ [ ] Backend: Trainer schema + search/filter endpoints
├─ [ ] Frontend: Trainer listing page
├─ [ ] Frontend: Filter UI (specialization, price, location)
└─ [ ] Test: Search 5+ trainers in browser

Week 3: Booking + Payments
├─ [ ] Backend: Booking schema + Razorpay endpoints
├─ [ ] Frontend: Booking modal + payment form
├─ [ ] Razorpay: Sandbox payment flow
└─ [ ] Test: Book and pay via sandbox

Week 4: Chat
├─ [ ] Backend: Socket.io chat server
├─ [ ] Frontend: Chat component
├─ [ ] Real-time: Messages send/receive live
└─ [ ] Test: Send messages between 2 browsers
```

---

## 💾 SAVE PROGRESS

After each working feature, commit to Git:

```bash
git add .
git commit -m "Feature: User authentication (signup/login working)"
git push
```

Update [COMPLETION_STATUS.md](../../DOCUMENTATION/04-PROJECT-MANAGEMENT/COMPLETION_STATUS.md):
- Mark feature as done
- Update progress bars
- Note any blockers

---

## 🆘 COMMON ISSUES & FIXES

### Issue: "Cannot find module 'bcryptjs'"
```bash
npm install bcryptjs
```

### Issue: "MongoDB connection failed"
Check `.env` file:
- Is `MONGODB_URI` correct?
- Is MongoDB running locally (`mongod`)?
- Or is MongoDB Atlas connection string valid?

### Issue: "CORS error: frontend can't call backend"
Backend `server.js` needs CORS enabled:
```javascript
const cors = require('cors');
app.use(cors());
```

### Issue: "API returns 500 error"
Check backend terminal for error logs. Then:
1. Look at error message
2. Check [TECHNICAL_REQUIREMENTS_AND_STACK.md](../../DOCUMENTATION/02-TECHNICAL-REFERENCE/TECHNICAL_REQUIREMENTS_AND_STACK.md) Category 2
3. Compare your code with example code
4. Fix and test again

---

## 📚 REFERENCE DOCS WHILE CODING

**Open these in browser tabs**:

1. [PRD_MVP_v2.1.md](../../DOCUMENTATION/01-PRODUCT-SPECIFICATION/PRD_MVP_v2.1.md) - Feature spec
2. [TECHNICAL_REQUIREMENTS_AND_STACK.md](../../DOCUMENTATION/02-TECHNICAL-REFERENCE/TECHNICAL_REQUIREMENTS_AND_STACK.md) - Code examples (use Category 2 for auth)
3. [ACTION_PLAN.md](../../DOCUMENTATION/04-PROJECT-MANAGEMENT/ACTION_PLAN.md) - Weekly checklist
4. [COMPLETION_STATUS.md](../../DOCUMENTATION/04-PROJECT-MANAGEMENT/COMPLETION_STATUS.md) - Progress tracking

---

## ✅ SUCCESS CHECKLIST FOR AUTH FEATURE

- [x] Backend running on localhost:5000
- [x] Frontend running on localhost:3000
- [x] Signup endpoint working (test with Postman)
- [x] Login endpoint working (test with Postman)
- [x] Signup form renders in browser
- [x] Can submit signup from frontend
- [x] JWT token stored in localStorage
- [x] User created in MongoDB
- [x] Can login with created user
- [x] Refresh token working (stay logged in after page refresh)

---

## 🚀 NEXT STEPS

1. **Now**: Follow Step 1-5 above (setup takes 30 min)
2. **Today**: Build signup/login (auth feature)
3. **Tomorrow**: Build trainer search (discovery feature)
4. **Next week**: Build booking + chat
5. **Feb 15**: Soft launch with 5 trainers

---

**Need help?**
- Re-read [TECHNICAL_REQUIREMENTS_AND_STACK.md](../../DOCUMENTATION/02-TECHNICAL-REFERENCE/TECHNICAL_REQUIREMENTS_AND_STACK.md) Category 2 (Backend setup)
- Check VS Code terminal for error logs
- Search error in Google (usually someone else had it)
- Check code examples in Category 2

---

**Status**: Ready to develop! Start Step 1 today.
