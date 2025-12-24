# TrainerFlow Pro - Product Requirements Document v2.0 (Comprehensive Reference | Indian Market | Gamified UI)

**Status:** Pre-Development Phase (₹0 Budget, 5-50 Users)  
**Author:** Chow, Sanat  
**Created:** 24 December 2025, IST  
**Last Updated:** 24 December 2025, 11:45 PM IST  
**Launch Deadline:** February 15, 2026 (8 weeks)  
**Target:** India-First (All Cities, All Ethnicities)  
**Scope:** Web App Only (Mobile-Responsive, iOS Safari Ready)  
**Budget:** ₹0 (Free tier services only)  
**Currency:** Indian Rupees (₹)  
**Capacity:** 5-50 pilot users, scalable to 500 by Q2 2026  
**Design:** Sleek Dark Theme + Gamification + Theme Selection (Future)  
**Sample Data:** 30+ Indian trainers across 10 cities, price range ₹500-15,000  

---

## 1. Executive Summary

**TrainerFlow Pro** is a revolutionary B2B2C fitness marketplace connecting independent trainers and fitness coaches with gym-goers across India. Unlike traditional gym apps or trainer-discovery platforms, TrainerFlow prioritizes:

- **Speed of Connection**: Book your first session with a trainer in minutes, not days
- **Cost Efficiency**: 30-50% cheaper than traditional personal training platforms (₹500-15,000 vs ₹2000+)
- **Unified Ecosystem**: One app for customers and trainers; seamless coordination
- **Trainer Empowerment**: Lead generation + payment processing in a single platform
- **Data Integrity**: Real-time verification, auto-dispute resolution, and accountability mechanisms
- **Trust & Transparency**: Bi-directional ratings, safety scores, credential verification
- **Engagement**: Gamification (XP, badges, streaks, levels) keeps users coming back
- **City-Based Discovery**: Mandatory city selection ensures relevant trainer recommendations

**Design Philosophy**: Sleek, futuristic dark theme that's easy on the eyes, with gamification elements for engagement and optional theme selection for future personalization. All prices in Indian Rupees with varied pricing brackets from ₹500-15,000/hour.

**MVP Philosophy**: Build ruthlessly focused on trainer-customer connection. Cut nice-to-haves. Ship in 8 weeks with ₹0 budget. Iterate based on 50 real users.

---

## 1.1 Deployment & Infrastructure Constraints

**Budget**: ₹0 per month
**Currency**: Indian Rupees (₹) for all transactions
**Tech Stack** (All Free Tiers):
- Frontend: Vercel (Next.js) - Free tier
- Backend: Railway or Render - Free tier (₹400/month credits)
- Database: MongoDB Atlas - 512MB free tier (enough for 50 users + history)
- Storage: Cloudinary - Free tier (50GB images/video)
- Payments: Razorpay Sandbox (testing only; live after raising ₹1-2L), ₹0 for live (2% fee)
- Chat: Socket.io + Redis (self-hosted via Railway)
- Email: SendGrid - 100 emails/day free
- Auth: JWT + Google OAuth - Free
- Monitoring: Sentry - Free tier
- CDN: Cloudflare - Free tier

**Capacity Realistic Goals**:
- Week 1-4: 5 trainers (₹500-5,000/hr), 10 customers
- Week 5-8: 10-15 trainers (₹500-15,000/hr), 30-50 customers
- Sample Dataset: 30 trainers across Mumbai, Bangalore, Delhi, Hyderabad, Chennai, Pune, Kolkata, Ahmedabad, Goa, Jaipur
- Month 3+: If successful, pay ₹2-5K/month to scale

---

## 2. User Personas

### 2.1 Primary Users

#### The Trainer (Coach, Nutritionist, Strength Coach)
- **Profile**: Independent or gym-based professionals, age 22-55
- **Goals**: 
  - Find new clients quickly (lead generation)
  - Manage existing clients without administrative overhead
  - Build reputation and verify credentials
  - Maximize earnings with transparent pricing
- **Pain Points**: 
  - Low client acquisition on their own
  - Manual session management and logging
  - Unreliable clients, no-shows
  - Complex payment collection

#### The Gym Visitor (Customer, Athlete, Fitness Enthusiast)
- **Profile**: Fitness-conscious individuals, age 18-65, in metros and small towns
- **Goals**: 
  - Find the RIGHT trainer quickly
  - Multi-trainer model (e.g., strength coach + nutrition coach)
  - Track workouts in one place
  - Transparent pricing, no long-term contracts
- **Pain Points**: 
  - Difficulty finding quality trainers locally
  - Gym apps don't connect them with real coaches
  - No accountability system
  - Hidden costs, unclear pricing

### 2.2 Secondary Users

#### The Admin/Platform Manager
- **Role**: Verify trainers, resolve disputes, monitor platform health
- **Tools**: Real-time analytics, 24-hour verification queue, dispute resolution dashboard

#### The Gym Owner (Future Phase 3)
- **Role**: Partnership for trainer co-marketing (future integration)

---

## 3. Core Features & Requirements

### 3.1 Trainer Onboarding & Verification (MVP - REQUIRED)

#### 3.1.1 Registration Workflow (Lean & Fast)

**Step 1: Basic Profile Setup** (2 minutes)
- Email/Phone registration with OTP verification (using Firebase free tier OR simple JWT)
- Full name, profile photo (JPG/PNG, auto-compressed via Cloudinary)
- Bio (max 200 chars, not 500)
- Single certification upload (PDF/JPG, max 5MB)
  - Must be: NASM, ACE, ISSA, ISSN, or Indian equivalent (NIA, ACSM)
  - No expiry tracking yet (P2)

**Step 2: Service Offerings (2 tiers, not 3)**
- Trainer defines pricing for TWO tiers only (simplifies DB, UI, testing):
  1. **Online Program**: Asynchronous (weekly plan + voice feedback)
     - Price: ₹500-2,000/week (fixed)
  2. **In-Person Sessions**: At gym location
     - Price: ₹300-1,500/session (fixed)

**Why cut "Dedicated Support"?**
- Requires real-time chat monitoring = support burden
- Too complex for MVP with $0 budget
- Can add in P2 (Month 4+)

**Step 3: Single Monetization Model (Commission-Based Only)**
- 10% platform fee (simple, no billing complexity)
- No upfront costs, no monthly fees
- Payout within 2-3 business days (via Razorpay, sandbox mode initially)
- **Cut Model B** (Flat-fee subscription) because:
  - Adds billing complexity
  - Requires recurring payment tracking
  - Too risky for 5-50 users initially

**Step 4: Calendar & Availability** (Simple)
- Add working hours per day (e.g., 5 AM - 10 PM)
- Mark days off
- NO auto-sync with calendar apps (P2)
- Default buffer time: 15 mins between sessions (fixed, not configurable)

**Step 5: Payment & Bank Details** (Minimal KYC)
- Bank account (NEFT/RTGS enabled)
- **GST number**: Optional (if <50 trainers, you can file returns manually)
- **PAN/Aadhaar**: Manual verification (not automated, you do it)

#### 3.1.2 Manual Admin Verification (YOU are the admin)

**Verification SLA**: 24 hours (you, personally)
- Open admin panel, see pending trainers
- Check certification (Google search + LinkedIn)
- Approve/Reject with one click

**Verification Statuses** (Simplified):
- **Pending** (0-24 hrs): Not visible in search
- **Verified**: Full marketplace access, green badge
- **Rejected**: Can reapply after 7 days

**Removed**:
- ❌ Expert Verified badge (too much overhead)
- ❌ Suspended/Banned flows (handle manually when needed)
- ❌ Automatic suspension for non-payment (50 users = manual)

#### 3.1.3 Verification Badges (Minimal)

**ONLY TWO badges to start**:
1. 🏆 **Verified Trainer**: Passed KYC (shown on profile)
2. ⭐ **Highly Rated**: 4.5+ stars on 10+ reviews (auto-generated)

**Cut badges for MVP**:
- ❌ Expert Verified
- ❌ Data-Driven Coach
- ❌ Time-based badges (New, Rising Star, etc.)
- ❌ Reputation badges

**Why?** Badges are cosmetic. Focus on trust signals (ratings, reviews) instead.

---

### 3.2 Customer Onboarding (MVP - REQUIRED)

#### 3.2.1 Registration Workflow (Lean)

**Step 1: Signup** (1 minute)
- Email/Phone with OTP
- Full name, age, profile photo (optional)

**Step 2: Fitness Profile** (2 minutes)
- Current fitness level: Beginner/Intermediate/Advanced
- Goals: Weight loss, muscle gain, endurance, flexibility (pick 1-2 max)
- Any injuries? (Yes/No + free text if yes)

**Step 3: Payment Setup** (1 minute)
- Add payment method (Credit/Debit card or UPI only)
- NO wallet/prepaid credits yet (P2)

**Removed for MVP**:
- ❌ Smart notifications preferences (add later)
- ❌ Subscription tiers (not applicable in MVP)

#### 3.2.2 Customer Dashboard (Minimal & Fast)

**Home Tab**:
- "Find a Trainer" button (primary CTA)
- Upcoming sessions (next 7 days) - max 3 cards
- Current trainers (max 5 cards)
- NO recommendations or AI suggestions (P2)

**Trainers Tab**:
- List of active trainers (sorted by rating)
- For each: Name, specialty, rating, next available slot
- Simple filters: Price range, specialty

**Workouts Tab**:
- Workout history (table, last 10 sessions)
- Date, trainer, exercises, notes

**Removed for MVP**:
- ❌ Nutrition/Notes tab (too complex for MVP; move to P2)
- ❌ Data siloization toggle ("Share All Data") - assume YES by default
- ❌ Cross-trainer notes - each trainer sees only their data

---

### 3.3 Marketplace & Discovery Engine (P1)

#### 3.3.1 Search & Filters

**Primary Search Parameters**:
1. **Service Type**: Online Basic | Dedicated Support | In-Person
2. **Price Range**: ₹500-₹5,000/week (slider)
3. **Trainer Specialty**: Strength | Nutrition | Cardio | Flexibility | Sports | Weight Loss | etc.
4. **Location** (for In-Person):
   - Gym name or city
   - Radius: 1km - 20km from customer location
5. **Availability**: 
   - Show only trainers "Open" during customer's preferred times
   - Trainer's calendar availability checked in real-time
6. **Experience Level**: <1 yr | 1-3 yrs | 3-5 yrs | 5+ yrs
7. **Rating/Reviews**: 3.5+ | 4+ | 4.5+ stars

**Advanced Filters** (P2):
- Trainers with specific certifications
- Trainers who work with your fitness level
- Trainers with clients who achieved YOUR goal
- Trainers who've worked at YOUR gym
- Multi-language support (trainers speaking Hindi, English, regional languages)

#### 3.3.2 Trainer Discovery Cards

Each trainer card shows:
- ✓ Profile photo + name + specialty badges
- ✓ Verification status badge + credentials
- ✓ Rating (★★★★☆ 4.5/5, based on paid reviews only; free users see count only)
- ✓ Price: Starting at ₹X/week
- ✓ Service tiers available
- ✓ Availability status: 🟢 "Open Today" | 🟡 "Next Available: Wed 6 PM" | 🔴 "No slots this week"
- ✓ Key stats:
  - 150+ sessions completed
  - 95% punctuality
  - 12 reviews (free users see ⭐ count, paid see full reviews)
- ✓ Call-to-action: "Book Session" | "Chat" | "View Profile"

#### 3.3.3 Trainer Profile Page (Customer View)

**Hero Section**:
- Large photo, name, primary specialty
- Verification badges
- Avg rating + review count

**About Section**:
- Bio (up to 500 chars)
- Certifications (with expiry dates)
- Years of experience
- "Specializations" pills: Strength Training, Nutrition, Women's Fitness, Post-Injury Recovery, etc.

**Pricing & Services**:
- Three service tiers with descriptions:
  - Online Basic: ₹1,500/week - "Weekly plan + voice feedback"
  - Dedicated Support: ₹3,500/week - "Daily check-ins, real-time chat"
  - In-Person: ₹2,000/session - "In-gym coaching at XYZ Gym"
- Session duration, cancellation policy, commitment period

**Availability Calendar**:
- 30-day calendar showing:
  - 🟢 Green: Available time slots
  - 🟡 Yellow: Limited availability
  - 🔴 Red: Fully booked

**Success Stories** (Testimonials):
- Customer photos + names (with privacy consent)
- "I lost 8 kg in 3 months" - Priya R., ⭐⭐⭐⭐⭐
- Quantified results where possible

**Trainer's "Trainer's Edge" (Reverse Rating)**:
- Aggregate stats trainers see about customers:
  - Avg punctuality score from all previous trainers
  - Avg coachability score
  - Avg communication score
  - Payment reliability
  - Overall profile safety score
- This is TRANSPARENT to customer (they can see what trainers see about them)

**Action Buttons**:
- "Book a Session" → Booking flow
- "Chat with Trainer" → In-app messaging
- "Add to Favorites" → Saved trainers list

#### 3.3.4 The Bi-Directional Rating System (P1)

**AFTER Session/Week Completion:**

**Customer Rating Trainer** (Released after session is closed):
- Free users (non-paying):
  - ✓ Can give "Positive Endorsements" (LinkedIn-style tags)
  - Examples: "Motivating" | "Knowledgeable" | "Punctual" | "Patient" | "Flexible"
  - Up to 5 endorsements per session
  - ✗ Cannot give star ratings or detailed reviews

- Paid users (subscription/prepaid customers):
  - ✓ Full 5-star rating (★★★★★)
  - ✓ Detailed review (max 500 chars)
  - ✓ Endorsement tags (5+)
  - ✓ Specific feedback: "Instructor Quality" | "Progress Made" | "Communication" | "Value for Money"

**Trainer Rating Customer** (The "Trainer's Edge"):
- After each session, trainer can rate customer on:
  1. **Punctuality**: Shows up on time (binary: Yes/No)
  2. **Coachability**: Follows programmed instructions (1-5 scale)
  3. **Communication**: Responsive, clear in needs (1-5 scale)
  4. **Payment Reliability**: Track record of paying on time (1-5 scale)
  5. **Effort/Intensity**: Puts in required work (1-5 scale)
  6. **Respect for Boundaries**: Adheres to office hours, professional conduct (1-5 scale)
  7. **Equipment Hygiene**: Follows gym etiquette (1-5 scale)
  8. **Consistency**: Logging frequency, workout adherence (1-5 scale)
  9. **Honesty**: Accuracy in reporting diet/activity (1-5 scale)

- **Aggregate "Safety Score"**: Calculated as weighted avg
  - Trainers see this aggregate before accepting a booking
  - Example: "This customer has 4.2/5 overall trainer rating from 8 previous trainers"
  - Low scores (<2.5) trigger a trainer confirmation: "This customer has some reviews. Proceed?"

**Review Visibility & Privacy**:
- Customer reviews → Public on trainer profile
- Trainer ratings (safety score) → Only visible to trainers, aggregate form
- Individual trainer ratings → NOT public (maintains customer privacy)
- Customers can see what trainers collectively rate them as (aggregate only)

---

### 3.4 Booking & Session Management (P1)

#### 3.4.1 Booking Flow

**Step 1: Select Trainer & Service**
- Choose trainer from search results
- Select service tier (Online Basic/Dedicated/In-Person)

**Step 2: Choose Time Slot**
- Calendar view of trainer's available slots
- For recurring: "One session" | "Weekly (4 weeks)" | "Monthly (ongoing)"
- Duration: Auto-set based on service type (Online: 1 hr, In-Person: 1 hr)

**Step 3: Confirm & Pay**
- Price summary:
  - Service cost (e.g., ₹3,500/week or ₹500/session)
  - Platform fee: 0% (if Model A for trainer; trainer pays it)
  - GST 18% (calculated & displayed)
  - Total: ₹3,570 (for ₹3,500 service)
- Payment method selection
- Booking confirmation

**Step 4: Confirmation**
- Session added to customer calendar
- Trainer receives notification
- Chat channel auto-opens between customer and trainer
- Trainer can confirm/request reschedule (for first-time clients)

#### 3.4.2 Session Attendance Verification (P1)

**Auto No-Show Detection** (7-day rule):

**Before Session** (1 day before):
- System sends reminder notification (12 hrs before session)
- Trainer & customer both get reminder

**During Session**:
- Trainer opens session detail
- TWO attendance options (choose one):
  1. **QR Code Scan**: Customer shows QR code in app, trainer scans to verify
  2. **In-App Approval**: Customer clicks "I'm Here" in app → trainer confirms

**After Session Completion**:
- Session can be marked "Completed" only if:
  - Attendance verified (QR or approval) AND
  - Trainer closes session in app (logs workout details)
- Status flow:
  - **Scheduled** → **In-Progress** → **Completed** (or **No-Show**)

**No-Show Auto-Trigger** (Day 7):
- If session status remains "In-Progress" or "Scheduled" after 7 days:
  - ✓ System auto-marks as **No-Show** at 00:00 on Day 7
  - ✓ **IMMEDIATE**: Customer refund issued (100% of session amount)
  - ✓ **IMMEDIATE**: Trainer penalty charged
    - Amount: 100% of session amount (charged to trainer's wallet, if negative wallet allowed)
    - Or: Charged to trainer's default payment method
  - ✓ **IMMEDIATE**: Dispute created (logged in admin dashboard)
  - ✓ Trainer's reputation hit:
    - No-show count increased
    - Avg rating may be impacted
    - If 3+ no-shows in 30 days: Account suspended (auto-notify trainer, give 48-hr appeal window)

**Grace Period for Non-Payment (Model B)** (P1):
- Trainer Model B subscription due: 1st of every month
- Grace period: 1 day (payment due by 23:59 on 2nd of month)
- On Day 2 at 00:00:
  - If payment not received: Account auto-suspended
  - Trainer cannot be booked, profile hidden from marketplace
  - Notification sent: "Subscription payment overdue. Reactivate within 7 days or account will be deleted"
  - After 7 days of suspension: Account deleted (data archived)

#### 3.4.3 Session Logging & Data Entry (P1)

**For Trainer - Session Closure**:
1. **Workout Details**:
   - Exercises performed (autocomplete from template library)
   - Sets, reps, weight for each exercise
   - Voice logging: Press record → "3 sets of 10 bench press at 80kg" → auto-transcribed
   - Photos/videos of client performing exercises (optional)

2. **Client Feedback**:
   - How did client perform? (Good/Fair/Needs Adjustment)
   - Any modifications made?
   - Client mood/energy level (1-5)
   - Equipment used

3. **Session Notes**:
   - General notes (max 500 chars)
   - Injury alerts / form corrections needed
   - Next session focus

4. **PR Tracking**:
   - New personal record detected? System auto-celebrates
   - Example: "New PR: 100kg Bench Press! 🎉 Previous was 95kg on Dec 15"

**For Customer - Session Confirmation**:
- Customer receives workout summary:
  - Exercises done, volume, time spent
  - Trainer's notes
  - Next session plan
  - Option to confirm/dispute details
- Can add own notes: "Felt strong today, excited for next session"

**Data Siloization**:
- All workout data is strictly siloed by trainer contract
- If "Share All Data" toggle is OFF:
  - Trainer A cannot see Trainer B's workout logs
  - Notes are private to each trainer
- If "Share All Data" toggle is ON:
  - All trainers see all workout data
  - All trainer notes are visible to all trainers
  - Cross-trainer insights enabled

---

### 3.5 In-App Chat System (P1)

#### 3.5.1 Chat Features

- **One chat thread per trainer-customer relationship**
  - Customer can chat with multiple trainers
  - Each trainer-customer pair has isolated chat history

**Message Types Supported**:
1. **Text**: Max 5,000 chars
2. **Voice**: Auto-transcribed to text (for accessibility)
3. **Image**: JPG/PNG, max 5MB, auto-compressed
4. **Video**: MP4, max 5MB (or link to cloud)
5. **Audio File**: MP3/WAV, max 5MB
6. **Document**: PDF, max 5MB (for programs, nutrition plans)

**Features**:
- Real-time delivery (WebSocket)
- Typing indicator ("Trainer is typing...")
- Read receipts (1 checkmark = delivered, 2 checkmarks = read)
- Message reactions (emoji picker)
- Pin important messages (e.g., program updates)
- Search chat history ("Search for 'biceps' messages")
- Auto-delete old messages option (90 days, trainer-configurable)

**Notifications**:
- Push notification for new messages (opt-in)
- Summary: "New message from Trainer X"
- Do not disturb hours (respects trainer's office hours)

#### 3.5.2 Chat Privacy & Data**

- Chat history stays with platform (encrypted)
- Trainer cannot export customer chats (privacy protection)
- Customer can request chat export (GDPR compliance, future)
- Archived chats: If relationship ends, chat becomes read-only after 30 days

---

### 3.6 Financials & Payment System (P1)

#### 3.6.1 Payment Processing

**Payment Gateway**: Razorpay (India-based, handles GST)

**Customer Payments**:
- Session booking → Money held by platform (escrow)
- Options:
  - Pay per session: ₹500 + 18% GST = ₹590 debited immediately
  - Subscribe for 4 weeks: ₹2,000 + 18% GST = ₹2,360 prepaid
  - Wallet credits: Load ₹5,000 (get ₹500 bonus) = ₹5,500 credits

**Trainer Payouts (Escrow Release)**:
- Money released to trainer wallet ONLY after:
  1. Session marked complete (attendance verified)
  2. Session closing logged (workout details entered)
  3. 1 business day has passed (buffer for dispute claims)

- Payout schedule:
  - Wallet → Bank account: Manual request any time, or auto-weekly on Friday
  - Processing time: 1-2 business days (NEFT)
  - Minimum payout: ₹100

**Trainer Wallet Management**:
- View balance: Cumulative earnings - payouts - penalties
- Transaction history: Detailed ledger of all sessions, bonuses, penalties
- Auto-payments: Set up recurring monthly withdrawal if >₹1,000

#### 3.6.2 GST Calculation & Compliance

**GST Rate**: 18% (India standard for personal training services)

**Calculation**:
- Service price: ₹1,000
- GST: ₹1,000 × 18% = ₹180
- Total charge to customer: ₹1,180

**For Trainers**:
- Model A (Commission-based):
  - Customer pays: ₹1,180 (including GST)
  - Platform receives: ₹1,180
  - Platform fee: 10% = ₹118
  - GST to government: ₹180 (platform's responsibility)
  - Trainer receives: ₹1,000 - ₹118 = ₹882
  
- Model B (Flat-fee):
  - Customer pays: ₹1,180 (including GST)
  - Platform receives: ₹1,180
  - GST to government: ₹180 (trainer might owe this if registered for GST)
  - Trainer receives: ₹1,000 (full amount)
  - Trainer's subscription: ₹1,180/month (billed separately)

**GST Return Reporting** (Admin):
- Monthly GST summary report
- Auto-generated for admin to file returns
- CSV export: Transaction-wise GST breakdown

#### 3.6.3 Dispute Resolution & Refunds (P1)

**Automated Dispute Resolution**:

**Case 1: No-Show (Customer Perspective)**
- If trainer doesn't show up / session not marked attended by day 7:
  - Auto-trigger: Customer refund (100%)
  - Auto-charge: Trainer penalty (100% of session cost)
  - Resolution: Auto-close as "Resolved - Auto Refund"

**Case 2: Customer Cancellation**
- <24 hrs before session: Non-refundable (trainer keeps full amount)
- ≥24 hrs before: Full refund to customer
- Cancellation logged for customer reputation

**Case 3: Trainer Cancellation**
- <24 hrs before: Trainer pays customer penalty (₹200 + refund)
- ≥24 hrs before: Full refund to customer, no penalty

**Case 4: Manual Dispute** (Customer or Trainer initiates)
- Either party can raise dispute within 7 days of session
- Details: "Trainer did not complete full session" | "Trainer was 30 mins late"
- Evidence: Photos, notes, chat history
- Admin review: Manual investigation (P2: AI-powered analysis)
- Resolution options:
  - Approve customer refund
  - Approve trainer fee (session was complete)
  - Partial refund (50-75%)
  - No action (maintain original payment)

**Refund Processing**:
- Approved refunds: Issued within 2 business days to original payment method
- Appeal window: 7 days after resolution

---

### 3.7 No-Show & Quality Penalties (P1)

#### 3.7.1 Trainer No-Show / Cancellation

**Definition**: Trainer doesn't show up or marks session incomplete without valid reason

**Penalty Structure**:
- **1st No-Show**: Warning + ₹100 platform fee penalty
- **2nd No-Show (within 30 days)**: Warning + ₹500 penalty
- **3rd No-Show (within 30 days)**: **Account Suspension** (48-hr notice, trainer can appeal)
- **4th+ No-Show**: Automatic ban (manual admin review required for reinstatement, fee ₹5,000)

**Trainer Appeal Process**:
- After suspension notice, trainer has 48 hours to submit appeal
- Valid reasons: Medical emergency, family emergency, system error (with proof)
- Admin review: Approve/Deny within 24 hours

#### 3.7.2 Customer No-Show / Cancellation (Reputation Impact)

**Definition**: Customer books session but doesn't show up / doesn't confirm attendance

**Reputation Hit**:
- Trainer ratings of customer increase "No-show" metric
- Aggregate "Safety Score" for customer decreases
- After 3 no-shows: Trainer can auto-decline future bookings from customer
- Customer can be "blocked" by trainer (visible in customer blocking list)

---

### 3.8 Blocking & Relationship Management (P1)

#### 3.8.1 Block Functionality

**Customer Can Block Trainer**:
- Trainer becomes unsearchable in customer's search results
- Any pending bookings are cancelled with full refund
- Trainer cannot reach customer via chat
- Block is private (trainer won't know they're blocked)

**Trainer Can Block Customer**:
- Customer becomes invisible in trainer's client list
- Customer cannot book trainer or view trainer profile
- Chat access revoked
- Block reason logged (for admin reference)

**Unblock**:
- Either party can unblock anytime (no cooldown)

#### 3.8.2 Relationship Lifecycle

**States**:
1. **Active**: Ongoing relationship, regular sessions booked
2. **Paused**: Customer not booking, but relationship maintained
3. **Ended**: Mutual agreement or no bookings for 60 days
   - Chat becomes read-only
   - Trainer can only send update: "Checking in, let's book another session"
4. **Blocked**: By customer or trainer

---

### 3.9 Gamification & Engagement (P1 + P2)

#### 3.9.1 Trainer Gamification

**Badges** (Already covered in 3.1.3):
- Credential badges: Verified, Expert, Data-Driven
- Reputation badges: Consistent Excellence, Client Results, Growth Mentor
- Time-based: New, Rising Star, Established, Master

**Leaderboards** (P2):
- Regional leaderboards: Top trainers in each city
- Specialty leaderboards: Top strength trainers, nutrition coaches, etc.
- Monthly leaderboards (based on new bookings, ratings, revenue)
- Displayed in app's "Discover" section

**Streaks & Milestones** (P1):
- **Training Streak**: Consecutive days with at least one session logged
- **Client Milestone**: "500th session on platform!" → Badge + notification
- **Rating Milestone**: "Reached 4.5 stars!" → Badge
- **Revenue Milestone**: "₹100K earned!" → Badge + special status

**Achievement System** (P1):
- **Rapid Response**: Reply to chat within 1 hour (5 times in a row) → Badge
- **Consistency King**: 90%+ attendance rate over 30 days → Bonus coins
- **Mentor Master**: 10 clients achieved their goals in last quarter → ₹500 bonus
- **Data Pioneer**: 100% session logging for 30 days → Badge

#### 3.9.2 Customer Gamification

**Goal Tracking** (P1):
- Define goals: "Lose 5 kg" | "Bench Press 100 kg" | "Run a 5K"
- Progress visualization: Gauge/chart showing % to goal
- Milestone celebrations: "You're 50% to your goal!" 🎉

**Badges** (P1):
- **Consistent Athlete**: 4-week streak of sessions
- **Transformation**: 10% progress toward primary goal
- **Perfect Record**: Zero no-shows, 30-day period
- **Multi-Coach Master**: Working with 3+ trainers
- **Data Diligent**: Logged notes/food intake 25+ days in a row

**Leaderboards** (P2):
- Gym-specific: "Top contributors at [Gym Name]"
- Challenge-based: "December Weight Loss Challenge" (opt-in, privacy-respecting)

**Rewards & Incentives** (P2):
- Achievements unlock: Free session credits (₹200-500)
- Referral rewards: Invite friend → ₹500 credit if they complete 1 session
- Loyalty bonus: Every 10th session gets 5% discount

**PR Celebrations** (P1):
- New personal record auto-detected
- Push notification: "🎉 NEW PR: Bench Press 100kg! (prev: 95kg)"
- Trainer notified: Can celebrate in chat
- Logged in customer's achievement feed

---

### 3.10 Admin Dashboard (P1)

#### 3.10.1 Real-Time Verification Queue

**Dashboard Overview**:
- Total pending verifications: "5 pending, 23 verified, 2 rejected"
- Average time to verify: "3.2 hours"
- SLA status: Green (all within 24 hrs), Yellow (approaching 24 hrs), Red (overdue)

**Verification Queue List**:
- Trainer name, signup time, time pending
- Quick action: "Approve" | "Reject" | "Request More Info"
- Searchable: By name, email, certification type, location

**Trainer Verification Detail**:
- Profile photo, certifications (viewable), bio
- Verification checklist:
  - ☐ Valid certifications (with links to verify online)
  - ☐ No previous bans
  - ☐ Professional profile quality
  - ☐ Bank details validated
  - ☐ GST number verified (if applicable)
- Admin decision: "Approve" | "Reject" | "Suspend" | "Request Changes"
- Rejection reason dropdown: Invalid certification | Suspicious profile | Multiple accounts | Other
- Free-text notes: For internal reference

#### 3.10.2 Analytics & Monitoring (P1)

**Key Metrics Dashboard**:
- **Platform Health**:
  - Active users (trainers, customers)
  - New signups (last 24 hrs, 7 days, 30 days)
  - Bookings completed (conversion rate)
  - Cancellation rate (customer, trainer)
  - No-show rate (customers, trainers)

- **Financial Health**:
  - Revenue (gross): ₹X collected
  - Trainer payouts: ₹Y paid out
  - Pending disputes: Count + amount at stake
  - Bad debt (unpaid trainers on Model B): ₹Z

- **Reputation**:
  - Avg customer rating: 4.3/5
  - Avg trainer rating from customers: 4.6/5
  - Customer safety score: Average 4.2/5
  - Most-reported issues: Count by category

**Charts & Reports**:
- Line chart: Bookings over time
- Pie chart: Revenue by region (city-wise)
- Heatmap: Peak booking times
- Top trainers: By revenue, rating, booking count
- Top issues: Dispute categories (No-Show, Late Cancellation, Quality, etc.)

#### 3.10.3 Dispute Resolution Dashboard (P1)

**Active Disputes**:
- List of all open disputes (with auto-resolved marked separately)
- Sort by: Date, status, amount, category

**Dispute Detail**:
- Trainer + Customer name
- Session details: Date, time, service type, amount
- Dispute type: No-Show | Late Cancellation | Quality Issue | Payment | Other
- Evidence:
  - Chat history
  - Session logs
  - Ratings left by either party
  - Photos/videos (if attached)

**Admin Actions**:
- **Auto-Resolved**: Display resolution taken (refund issued, penalty charged)
- **Manual Review** (P2): Admin can:
  - Approve proposed resolution
  - Investigate further
  - Request additional evidence
  - Make custom decision (e.g., 50% refund)
  - Document decision with reasoning

**Dispute History**:
- View closed disputes
- Appeal tracking: How many appeals, average appeal success rate

#### 3.10.4 Trainer Management

**Trainer List**:
- All trainers, filterable by: Status (Pending, Verified, Suspended, Banned)
- Searchable by name, email, location

**Trainer Detail**:
- Full profile, certifications, verification badge
- Session history (count, dates)
- Revenue: Total earned, total pending
- Customer ratings: Avg rating, review count
- Disputes: Count, resolution status
- Payment model: Model A or Model B
- Subscription status: If Model B, next due date

**Admin Actions**:
- Suspend trainer (reason, duration)
- Ban trainer (permanent, requires manual review)
- Reset trainer profile (if reapplying)
- Adjust ratings/reviews (if fraudulent)
- Manual payout (in case of system error)
- Send message to trainer: Alerts, reminders, warnings

**Suspension & Ban Workflow**:
- **Suspend**: Trainer cannot be booked, profile hidden, 48-hr notice
  - Reasons: Non-payment (Model B), Safety violation, 3+ no-shows
  - Automatic for non-payment after 1-day grace period
  - Trainer can appeal within 48 hours
  
- **Ban**: Permanent removal (manual review required)
  - Reasons: Fraud, Sexual harassment, Violence, Repeated violations
  - Immediate effect (no appeal window)
  - Trainer data archived, not deleted (legal requirement)

#### 3.10.5 Customer Management (P2)

- Customer list (future: with safety scores visible to admin)
- Customer detail page
- Block/unblock management
- Send messages/alerts

#### 3.10.6 System Alerts & Notifications

- Real-time alerts:
  - New dispute flagged
  - Trainer banned/suspended
  - Payment processing error
  - Session not closed after 7 days (no-show alert)

---

### 3.11 Notifications & Communication (P1)

#### 3.11.1 Notification Channels

1. **In-App Notifications** (Primary):
   - Bell icon, notification center
   - Grouped by category: Bookings, Messages, Payments, Achievements

2. **Push Notifications** (Mobile):
   - Scheduled: 1 day before session, 1 hour before session
   - Real-time: New message, payment issue, dispute

3. **Email Notifications** (Optional, user-configurable):
   - Weekly summary: Sessions, earnings, messages
   - Alerts: Payment failed, account suspended

4. **SMS Notifications** (Future Phase 2):
   - Critical alerts: Payment due, suspension notice

#### 3.11.2 Notification Preferences

- Users can customize:
  - Session reminders (on/off, timing)
  - Message notifications (in-app, push, email)
  - Payment alerts (on/off)
  - Marketing emails (opt-in/out)
- Do-not-disturb hours: Respects trainer's office hours

---

### 3.12 Data Privacy & Security (P1 + Future)

#### 3.12.1 Data Siloization (P1)

**Default**: Trainers are STRICTLY SILOED
- Trainer A cannot see any data from Trainer B
- This includes:
  - Workout logs from other trainers
  - Notes from other trainers
  - Chat history with other trainers
  - Payment history with other trainers
  - Customer's other active trainers (not visible)

**Toggle: "Share All Data with Trainers"**:
- Customer can enable this per trainer or globally
- When enabled: Trainer sees ALL customer data across platform
- When disabled: Trainer sees only their contract data + aggregated progress

**Sensitive Data Encryption**:
- Health data (workouts, measurements, health history): Encrypted at rest
- Payment info: PCI-DSS compliant (stored with Razorpay, not locally)
- Chat messages: Encrypted end-to-end (future Phase 2)

#### 3.12.2 Compliance (P2 + Future)

- **GDPR Ready**: Data export, right to deletion (future)
- **India Data Protection Law**: Compliance with data localization (servers in India)
- **KYC Compliance**: Trainer verification via Aadhaar/PAN

---

## 4. Platform Roadmap & Prioritization

### Priority 1 (MVP - April 1, 2026 Deadline)
- ✅ Trainer registration, verification, profile
- ✅ Customer registration, profile, fitness goals
- ✅ Marketplace search & discovery
- ✅ Booking flow & calendar management
- ✅ Session attendance verification (QR + approval)
- ✅ Workout logging & data entry
- ✅ Payment processing & escrow
- ✅ In-app chat (text + voice)
- ✅ Basic ratings (customer → trainer, trainer → customer)
- ✅ Admin verification queue & dashboard
- ✅ Auto no-show detection & resolution
- ✅ Gamification (basic badges, streaks)
- ✅ Notifications (in-app, push)

### Priority 2 (6 Months Post-Launch)
- ✅ Leaderboards (trainer, customer)
- ✅ Advanced search filters
- ✅ Trainer-to-trainer collaboration (co-coaching)
- ✅ Trainer search for potential clients (reverse discovery)
- ✅ Detailed analytics for trainers
- ✅ Workout templates library
- ✅ Progress reports (PDF export)
- ✅ Subscription tiers for customers (monthly plans)
- ✅ SMS notifications
- ✅ Email digest summaries

### Priority 3 (12 Months Post-Launch)
- ✅ Wearable integrations (Apple Health, Fitbit, Strava)
- ✅ AI-powered workout recommendations
- ✅ Video call integration (trainer-customer coaching)
- ✅ Nutrition logging integration
- ✅ Goal achievement matching algorithm
- ✅ Gym management system integration
- ✅ Blog/content library for trainers
- ✅ End-to-end encrypted chat
- ✅ Custom workout generator (AI)

### Future Phases (18+ Months)
- ✅ Trainer-to-gym partnerships
- ✅ Group class scheduling
- ✅ Trainer directory (white-label for gyms)
- ✅ International expansion
- ✅ Blockchain-based reputation (far future)

---

## 5. Target Metrics & Success Criteria

### Launch Day (April 1, 2026)
- 30 customers, 5 verified trainers
- 20 bookings in first week
- 0 critical bugs in production

### Month 1-3
- 500 customers, 50 trainers
- 40% customer retention (30+ day active)
- 80% on-time session completion rate
- Avg trainer rating: 4.3+ stars

### Month 6
- 5,000 customers, 300 trainers
- 60% retention
- ₹50K monthly revenue
- 95% on-time completion
- Avg customer satisfaction: 4.4/5

### Year 1
- 50,000 customers, 2,000 trainers
- ₹500K monthly revenue
- Presence in 10 Indian cities
- 70% customer retention
- 50+ trainer collaborations/partnerships

---

## 6. Non-Functional Requirements

### Performance
- Page load: <2 seconds (web), <1.5s (mobile)
- API response: <200ms median
- Chat message delivery: <1 second
- No timeout on file uploads (<5MB)

### Scalability
- Handle 100K concurrent users
- 10M+ sessions logged
- Real-time push to 50K+ users simultaneously

### Reliability
- 99.9% uptime SLA
- Automated backups (daily)
- Disaster recovery plan (RTO: 4 hrs, RPO: 1 hr)

### Offline-First (Gyms with poor connectivity)
- Core app functions work offline:
  - View workouts
  - Log new workout
  - View chat history
  - Check trainer availability (cached)
- Background sync on reconnection
- Queue management for failed transactions

### Security
- SSL/TLS encryption (all data in transit)
- AES-256 encryption (health data at rest)
- Password requirements: 12+ chars, complexity rules
- 2FA option for trainers (future)
- Fraud detection (suspicious payment patterns)
- OWASP Top 10 compliance

### Accessibility
- WCAG 2.1 AA compliance
- Screen reader support
- High contrast mode
- Keyboard navigation

### Browser/Device Support
- **Web**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Mobile**: iOS 14+, Android 8.0+
- Responsive design: Mobile-first approach

---

## 7. Success Stories & Market Fit

**Target Customer Profile**:
- Age: 22-45 (gym goers)
- Tech-savvy, fitness-conscious
- Budget: ₹500-2,000/week for training
- Pain point: Difficulty finding quality trainers, lack of structure

**Target Trainer Profile**:
- Age: 25-50 (independent or gym-affiliated)
- Seeking additional income or full-time coaching
- Pain point: Lead generation, client management
- Upside: 3-5 new clients in first month of platform use

**Competitive Advantage**:
1. **Speed**: Book first session in <5 minutes (vs. 1-2 weeks on other platforms)
2. **Cost**: 30-50% cheaper than traditional personal training studios
3. **Transparency**: All pricing, ratings, credentials visible upfront
4. **Flexibility**: One session or ongoing, multiple trainers, any specialty
5. **Local Focus**: Small town to metro coverage, gym-native
6. **Data Integrity**: Senior QA-led design, auto no-show detection, real accountability

---

## 8. Technology Stack (High-Level)

- **Backend**: Node.js + Express.js + MongoDB
- **Frontend**: Next.js + React (SSR for SEO)
- **Mobile**: React Native or Flutter (future Phase 2)
- **Real-time**: WebSocket (Socket.io)
- **Payment**: Razorpay API
- **Cloud**: AWS (EC2, RDS for backups)
- **Storage**: AWS S3 (images, documents)
- **Authentication**: JWT + OAuth 2.0 (Google/Apple sign-in, future)
- **Analytics**: Mixpanel or Plausible
- **Monitoring**: Sentry + CloudWatch

---

## 9. Go-To-Market Strategy (Post-Launch)

### Phase 1: Soft Launch (Feb-March 2026)
- Closed beta: 5 trainers, 30 customers
- Iterate on feedback
- Smooth out bugs

### Phase 2: Hard Launch (April 1, 2026)
- 50 trainers, 1,000 customers (targeted)
- Press release: "₹500 for first trainer session" offer
- Social media blitz
- Influencer partnerships with fitness content creators

### Phase 3: Growth (Apr-Dec 2026)
- Expand to 10 cities
- Trainer ambassador program (top trainers get 20% referral bonus)
- Gym partnerships (co-marketing)
- Content marketing (blog, YouTube, TikTok tips)

---

## 10. Summary of Key Requirements

| Feature | P1 | Details |
|---------|----|----|
| Trainer Verification | P1 | 24-hr SLA, manual admin review, badges |
| Marketplace | P1 | Search, filters, trainer cards, reviews |
| Booking | P1 | Calendar, service tiers, instant confirmation |
| Attendance | P1 | QR scan + approval, 7-day auto no-show |
| Payments | P1 | Razorpay, GST, escrow, Model A/B pricing |
| Chat | P1 | Text, voice, images, docs (5MB max) |
| Data Siloization | P1 | Trainer A/B siloed, "Share All Data" toggle |
| Ratings | P1 | Customer → Trainer (free/paid), Trainer → Customer |
| Admin Dashboard | P1 | Verification queue, analytics, dispute resolution |
| Gamification | P1 | Badges, streaks, milestones, PR celebrations |
| Notifications | P1 | In-app, push (reminders, messages, alerts) |

---

**Document Status**: Ready for Development  
**Last Updated**: December 24, 2025  
**Next Review**: February 1, 2026 (Pre-launch review)
