# TrainerFlow Pro - Complete Page Structure & Site Map

**Document Purpose**: Define all pages we're building in MVP (v1.0) and their exact features  
**Status**: Final - Ready for Development  
**Last Updated**: December 24, 2025  

---

## 🎯 PAGES FOR MVP (v1.0) - PHASE 1 TO PHASE 4

```
TOTAL PAGES: 11 Pages + 4 Modals
TOTAL FLOWS: Auth Flow, Discovery Flow, Booking Flow, Dashboard Flow, Chat Flow
ESTIMATED COMPONENTS: 35-40 React Components
ESTIMATED DEV TIME: 6-7 weeks (1-2 components/day)
```

---

## 📋 COMPLETE PAGE LIST

### 1. PUBLIC PAGES (No Login Required)

#### 1.1 Landing/Home Page (/)
**Purpose**: Introduce the app, drive sign-up  
**Key Sections**:
- Navigation bar with logo + links + theme toggle
- Hero section with value proposition
- 3-column feature section (Expert Trainers, Easy Booking, Real-time Chat)
- CTA buttons (Explore Trainers, Sign Up)

**Components**:
- Navbar (Logo, Links, Theme Toggle Button)
- Hero (Gradient Background, Heading, Subheading, CTAs)
- Features Grid (3 cards with icons + descriptions)
- Footer (Links, Social, Copyright)

**Mobile**: Fully responsive, stack columns

---

#### 1.2 Sign Up Page (/signup)
**Purpose**: Register as customer or trainer  
**Key Sections**:
- Auth container with form
- 4-step form:
  1. Full Name + Email + Password
  2. Role selection (Customer or Trainer)
  3. Fitness profile (Goal, Level, Injuries - for customers only)
  4. Success page with next steps

**Components**:
- AuthContainer (Card styling)
- FormGroup (Inputs, Labels)
- RadioGroup (Customer/Trainer role)
- PasswordInput with strength meter
- SuccessMessage

**Features**:
- Email OTP verification (Phase 2)
- Google OAuth (Phase 2)
- Phone number option (Phase 2)

**Mobile**: Full-width form, single column

---

#### 1.3 Login Page (/login)
**Purpose**: Authenticate existing users  
**Key Sections**:
- Auth container with email + password form
- "Remember me" checkbox
- "Forgot password?" link (Phase 2)
- Sign up link

**Components**:
- AuthContainer
- EmailInput
- PasswordInput
- RememberMeCheckbox
- LinkButton (for password reset)

**Features**:
- JWT token generation
- localStorage token storage
- Session management

**Mobile**: Full-width form

---

### 2. AUTHENTICATED PAGES (Login Required)

#### 2.1 Trainer Discovery Page (/discover)
**Purpose**: Browse and search trainers  
**Key Sections**:
- Search bar with filters
- Filter options (Specialty, Price range, Rating, Availability)
- Trainer cards grid (6 trainers per page)
- Pagination/infinite scroll (Phase 2)

**Trainer Card Details**:
- Trainer photo (emoji placeholder for MVP)
- Name + Specialty
- Rating (5-star display)
- Badge (Verified Expert, Top Trainer, etc.)
- Student count (e.g., "250+ Students Trained")
- Price per hour (₹)
- Short bio (2-3 sentences)
- "Book Session" button

**Components**:
- SearchBar (Text input + filters)
- FilterPanel (Specialty dropdown, Price slider, Rating filter)
- TrainerCard (Photo, Info, Rating, Badge, CTA)
- TrainerGrid (Responsive layout)
- Pagination (Phase 2)

**Features**:
- Real-time search as you type
- Filter by specialty (Weight Loss, Yoga, Strength, HIIT, CrossFit, Martial Arts, etc.)
- Filter by price range (₹500-1200, ₹1200-2500, ₹2500+)
- Filter by availability (Today, This Week, Anytime)
- Sort by (Rating, Price Low-High, Recent, Most Popular)

**Mobile**: Single column card layout, sticky filters

---

#### 2.2 Trainer Profile Page (/trainer/:id) [Phase 2]
**Purpose**: Detailed trainer information  
**Key Sections**:
- Hero section (Photo, Name, Specialty, Rating, Reviews count)
- Bio (Full description, credentials, experience)
- Services offered (1-on-1, Group, Consultation with descriptions)
- Schedule (Available time slots)
- Reviews (Last 10, filterable by rating)
- "Book Session" button (sticky footer)

**Components**:
- ProfileHeader (Photo, Name, Rating, Badges)
- BioBio (Expandable text)
- ServicesSection (3 cards)
- ScheduleWidget (Calendar view of availability)
- ReviewsList (Cards with avatar, name, rating, text, date)

**Features**:
- View all trainer details before booking
- See actual reviews from customers
- Check real availability calendar
- Contact trainer option (Phase 2)

---

#### 2.3 Dashboard Page (/dashboard)
**Purpose**: User's personal fitness tracking hub  
**Key Sections**:
- Welcome message ("Hi John, ready to level up?")
- Gamification stats (4 cards):
  - Experience Points (₹, total XP, level)
  - Streaks (🔥 current streak, days)
  - Achievements (🏆 badges earned)
  - Progress Level (Beginner → Silver → Gold → Platinum → Diamond)
- Session stats (4 cards):
  - Upcoming Sessions (count)
  - Completed Sessions (count)
  - Favorite Trainers (count)
  - Total Spent (₹)
- Tabs: Upcoming Sessions | Past Sessions | Favorite Trainers

**Tabs Detail**:
1. **Upcoming Sessions**:
   - List of next 3-5 sessions
   - Each session card shows: Trainer name + specialty + date + time + duration
   - Status badge (UPCOMING)
   - Actions: Message trainer, Reschedule, Cancel

2. **Past Sessions**:
   - List of completed sessions
   - Each session card shows: Trainer name + date + duration
   - Status badge (COMPLETED)
   - Rating section (1-5 stars + optional text review)
   - Action: Leave review

3. **Favorite Trainers**:
   - Grid of favorite trainers (same as discovery cards but compact)
   - Quick "Book Again" button for each

**Components**:
- WelcomeHero (Greeting message)
- StatCard (XP, Streaks, Achievements, Progress)
- SessionCard (Trainer info, date, status, actions)
- RatingWidget (Star rating + review input)
- TabSelector (Upcoming, Past, Favorites)

**Features**:
- Real-time session updates
- Upcoming session notifications (push in Phase 2)
- One-click reschedule/cancel (Phase 2)
- Easy review submission
- Fitness progress tracking (Phase 2)

**Mobile**: Cards stack vertically, tabs horizontal scroll

---

#### 2.4 Booking Modal (Modal on /discover)
**Purpose**: Book a session with selected trainer  
**Key Sections**:
- Modal header with trainer name
- Date picker (calendar view)
- Time picker (dropdown of available slots: 9 AM, 10 AM, etc.)
- Session type (1-on-1 60 min, Group 60 min, Consultation 30 min)
- Special requests (optional textarea)
- Total price display
- Cancel + Confirm buttons

**Components**:
- Modal (Dark overlay + centered card)
- DatePicker (Calendar, select date)
- TimePicker (Dropdown, select time)
- SessionTypeSelector (3 radio options)
- TextArea (Special requests)
- PriceDisplay (Total ₹ amount)
- ActionButtons (Cancel, Confirm)

**Features**:
- Real-time price calculation (hour × trainer rate)
- Unavailable dates greyed out
- Time slots update based on availability
- Timezone handling (Phase 2)

**Mobile**: Full-width modal, scroll if needed

---

#### 2.5 Payment Modal (Modal after booking)
**Purpose**: Process payment via Razorpay  
**Key Sections**:
- Order summary (Trainer, Date, Time, Amount)
- Payment method (UPI, Card, Wallet - Phase 2)
- Razorpay integration
- Success/error handling

**Components**:
- OrderSummary (Booking details)
- PaymentForm (Razorpay integration)
- SuccessMessage (Booking confirmed + receipt)
- ErrorMessage (Payment failed)

**Features**:
- Razorpay test mode (MVP)
- Real payments (Phase 2, after ₹1-2L raised)
- Invoice generation (Phase 2)
- Refund handling (Phase 2)

---

### 3. COMMUNICATION PAGES

#### 3.1 Chat Page (/chat)
**Purpose**: Communicate with trainers between sessions  
**Key Sections**:
- Two-pane layout:
  - Left: Chat list (Trainer avatars, name, last message, timestamp)
  - Right: Chat window (Messages, input field)
- Header (Trainer name + "Online" indicator)
- Message list (Received on left, Sent on right)
- Input area (Text input + Send button)

**Components**:
- ChatList (List of conversations, clickable items)
- ChatWindow (Messages display)
- Message (Left/right alignment, text, timestamp)
- MessageInput (Textarea + send button)

**Features**:
- Real-time messaging (Socket.io)
- Message timestamps
- Unread message count (Phase 2)
- Typing indicator (Phase 2)
- File sharing (Phase 2)

**Mobile**: Single pane, switch between chat list and window with back button

---

### 4. SETTINGS & PROFILE PAGES

#### 4.1 Profile Settings Page (/settings/profile) [Phase 2]
**Purpose**: Update personal information  
**Key Sections**:
- Profile photo upload (Cloudinary)
- Basic info (Name, Email, Phone)
- Fitness profile (Goal, Level, Injuries, Preferences)
- Emergency contact (Phase 2)

**Components**:
- ProfileHeader (Photo with upload button)
- FormGroups (Text inputs, selects, textareas)
- SaveButton (Submit changes)

---

#### 4.2 Payment Settings Page (/settings/payment) [Phase 2]
**Purpose**: Manage payment methods  
**Key Sections**:
- Saved cards/UPI
- Add new payment method
- Billing history
- Refund policy

---

#### 4.3 Preferences Page (/settings/preferences) [Phase 2]
**Purpose**: Notification + theme preferences  
**Key Sections**:
- Theme selector (Light, Dark, Auto)
- Notification settings (Email, Push, SMS - Phase 2)
- Language selector (English, Hindi - Phase 2)
- Privacy settings

**Components**:
- ThemeSelector (3 radio options with previews)
- NotificationToggle (On/Off for each type)
- LanguageSelector (Dropdown)
- PrivacyCheckboxes

---

#### 4.4 Trainer Profile Page (/trainer/settings) [Trainer Only, Phase 1.5]
**Purpose**: Trainers manage their profile  
**Key Sections**:
- Photo + Bio
- Specialties (Multi-select checkboxes)
- Hourly rate (₹)
- Availability (Time slots)
- Certifications (Image uploads)
- Bank details (For payments)

---

### 5. ADMIN & MODERATION PAGES [Phase 2]

#### 5.1 Admin Dashboard (/admin) [Trainer Moderation]
**Purpose**: Verify trainers, moderate content  
**Key Sections**:
- Pending trainers (list)
- Reviews moderation
- Dispute resolution
- Analytics (Users, Sessions, Revenue)

---

---

## 📊 PAGE SUMMARY TABLE

| # | Page Name | Path | Type | Components | Status |
|---|-----------|------|------|------------|--------|
| 1 | Home | / | Public | Hero, Features, Footer | MVP v1.0 |
| 2 | Sign Up | /signup | Public | AuthForm, RoleSelector, SuccessMsg | MVP v1.0 |
| 3 | Login | /login | Public | AuthForm, Links | MVP v1.0 |
| 4 | Discover Trainers | /discover | Protected | SearchBar, Filters, TrainerGrid, Pagination | MVP v1.0 |
| 5 | Trainer Profile | /trainer/:id | Protected | ProfileHeader, Bio, Reviews, Schedule | Phase 2 |
| 6 | Dashboard | /dashboard | Protected | Stats, Tabs, SessionCards, Reviews | MVP v1.0 |
| 7 | Chat | /chat | Protected | ChatList, ChatWindow, Messages, Input | MVP v1.0 |
| 8 | Settings - Profile | /settings/profile | Protected | ProfileForm | Phase 2 |
| 9 | Settings - Payment | /settings/payment | Protected | PaymentMethods | Phase 2 |
| 10 | Settings - Preferences | /settings/preferences | Protected | ThemeSelector, Notifications | Phase 2 |
| 11 | Trainer Settings | /trainer/settings | Trainer Only | ProfileForm, Availability, Certifications | Phase 1.5 |
| 12 | Admin Dashboard | /admin | Admin Only | UserList, Reviews, Analytics | Phase 2 |

**Modals** (Not separate pages, embedded in existing pages):
- Booking Modal (on /discover)
- Payment Modal (on /discover after booking)
- Confirmation Modals (Cancel, Reschedule)
- Review Modal (on /dashboard)

---

## 🎮 GAMIFICATION ELEMENTS (Across All Pages)

**XP Display**: Dashboard + Profile header  
**Streaks**: Dashboard, notification after session  
**Badges**: Trainer cards, profile, dashboard  
**Progress Level**: Dashboard, profile progress bar  
**Leaderboard**: Dashboard tab (Phase 2)  
**Achievements Pop-up**: On unlock (Phase 2)  

---

## 🔄 USER FLOWS

### Customer Flow
1. Landing → Sign Up/Login
2. Dashboard (welcome)
3. Discover → Select Trainer
4. Booking Modal → Payment Modal
5. Success → Dashboard (upcoming session added)
6. Scheduled date → Session happens
7. After session → Rate + Review (Dashboard tab)
8. Chat with trainer anytime

### Trainer Flow (MVP)
1. Sign Up with "Trainer" role
2. Verification (Admin manually)
3. Dashboard shows upcoming sessions
4. Accept/Reject sessions (Phase 2)
5. Chat with customers
6. After session → Get rated
7. Manage profile/availability

---

## 📱 RESPONSIVE DESIGN TARGETS

- **Mobile** (320-768px): 60% of traffic - Stack layout, bottom nav
- **Tablet** (768-1024px): 20% of traffic - 2-column layout
- **Desktop** (1024px+): 20% of traffic - Full 3-column layout with sidebars

---

## 🚀 BUILD PRIORITY (Week-by-week)

**Week 1**: Home + Auth (Sign Up, Login)  
**Week 2**: Discover + Trainer Cards  
**Week 3**: Booking + Payment Modal  
**Week 4**: Dashboard + Reviews  
**Week 5**: Chat (Socket.io integration)  
**Week 6**: Polish + Responsive fixes  
**Week 7**: Testing + Performance  
**Week 8**: Deployment + Launch prep  

---

## ✅ MVP CHECKLIST: IS THIS COMPLETE?

✅ **Customer Journey**: Home → Auth → Discover → Book → Pay → Dashboard → Chat → Review  
✅ **Trainer Journey**: Auth (as trainer) → Verification → Chat → Get Rated  
✅ **Gamification**: XP, Streaks, Badges, Levels visible on Dashboard  
✅ **Design**: Dark sleek theme with gradient accents + gamification animations  
✅ **Currency**: All prices in ₹ (Indian Rupees)  
✅ **Payment**: Razorpay integration (sandbox MVP, live later)  
✅ **Chat**: Real-time messaging (Socket.io)  
✅ **Responsive**: Mobile-first design across all pages  
✅ **Theme Selection**: Toggle button in navbar (future implementation noted)  

---

**Document Status**: Final, Ready for Development Start (January 2, 2026)  
**Reviewed**: ✅ Matches SAMPLE_UI.html, ✅ Matches PRD v2.1, ✅ Complete user flows  

