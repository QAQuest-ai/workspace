# TrainerFlow Pro - Quick Reference Guide

## 🎯 5-Minute Overview

### What is TrainerFlow Pro?
A B2B2C fitness marketplace connecting independent trainers with gym-goers across India. Think of it as Uber for personal trainers.

### Key Features
- **For Trainers**: Lead generation, client management, payment processing
- **For Customers**: Find trainers, book sessions, track workouts, chat
- **For Admin**: Verify trainers, resolve disputes, monitor analytics

### Timeline
- **Soft Launch**: February 2026
- **Hard Launch**: April 1, 2026
- **Target Users**: 30 customers, 5 trainers on launch day

---

## 🏗️ Project Files Location

| Component | Location | Status |
|-----------|----------|--------|
| PRD v2.0 | `/workspace/TrainerFlow_Pro_PRD_v2.0.md` | ✅ Complete |
| Backend | `/workspace/trainerflow-pro/backend/` | ✅ Scaffolded |
| Frontend | `/workspace/trainerflow-pro/frontend/` | ✅ Scaffolded |
| Dev Guide | `/workspace/trainerflow-pro/docs/DEVELOPMENT_GUIDE.md` | ✅ Complete |
| This Guide | `/workspace/PROJECT_INITIALIZATION_SUMMARY.md` | ✅ Complete |

---

## 💻 Quick Start (5 minutes)

### Terminal 1: Backend
```bash
cd /workspace/trainerflow-pro/backend
npm install
cp .env.example .env  # Edit with your keys
npm run dev
# Runs on http://localhost:5000
```

### Terminal 2: Frontend
```bash
cd /workspace/trainerflow-pro/frontend
npm install
echo "NEXT_PUBLIC_API_URL=http://localhost:5000" > .env.local
npm run dev
# Runs on http://localhost:3000
```

### Terminal 3: MongoDB (if local)
```bash
mongod
# Listens on 127.0.0.1:27017
```

---

## 📊 Key Business Metrics

### Trainer Pricing
- **Model A** (Commission): 10% fee per booking, no upfront cost
- **Model B** (Subscription): ₹1,000 upfront + ₹1,000/month, 100% revenue

### Customer Pricing
- **Pay-per-session**: ₹500-2,000 per session + 18% GST
- **Weekly subscription**: ₹1,500-5,000/week + 18% GST
- **Wallet top-up**: ₹5,000 gives ₹5,500 credits (10% bonus)

### Revenue Model (Trainer Model A)
```
Customer pays: ₹1,180 (₹1,000 service + ₹180 GST)
Platform takes: 10% = ₹118
Trainer gets: ₹882
```

---

## 🔑 Core Features by Priority

### P1 (MVP - Must have by April 1)
- ✅ Trainer onboarding & verification (24-hr SLA)
- ✅ Customer profile & fitness goals
- ✅ Marketplace search with filters
- ✅ Booking calendar & confirmation
- ✅ Attendance verification (QR code or app approval)
- ✅ Auto no-show detection (7-day rule)
- ✅ Payment processing (Razorpay) with escrow
- ✅ In-app chat with media (text, voice, image, video, docs)
- ✅ Ratings (Customer→Trainer public, Trainer→Customer private)
- ✅ Admin verification queue & dashboard
- ✅ Gamification (badges, streaks, PR celebrations)
- ✅ Notifications (in-app, push)

### P2 (6 months post-launch)
- 🔲 Leaderboards (regional, specialty-based)
- 🔲 Trainer search for clients (reverse discovery)
- 🔲 Advanced analytics for trainers
- 🔲 Wearable integrations (Apple Health, Fitbit)
- 🔲 SMS & WhatsApp notifications
- 🔲 Video call coaching

### P3 (12+ months)
- 🔲 AI-powered recommendations
- 🔲 Gym partnerships
- 🔲 Group classes
- 🔲 Blockchain reputation (future vision)

---

## 🗄️ Database Models

### 7 Core Collections

1. **User** (Base for all users)
   - Email, phone, password
   - Profile: name, photo
   - Type: trainer, customer, admin
   - KYC: PAN, Aadhaar, GST

2. **Trainer** (Extends user)
   - Services: Online Basic, Dedicated, In-Person
   - Certifications & badges
   - Availability schedule
   - Ratings & wallet
   - Earnings tracking

3. **Customer** (Extends user)
   - Fitness goals & injuries
   - Active trainers list
   - Safety score (from trainer reviews)
   - Wallet balance

4. **Booking** (Session record)
   - Session details: date, time, duration
   - Attendance: verified, no-show
   - Workout log: exercises, sets, reps
   - Payment: amount, status, dispute
   - Ratings: from both sides

5. **Chat** (Message thread)
   - One per trainer-customer pair
   - Messages with media attachments
   - Read receipts
   - Unread count

6. **Payment** (Transaction record)
   - Razorpay order & payment IDs
   - Amount, GST, fees
   - Escrow status: held, released, refunded
   - Status: pending, captured, failed, refunded

7. **Rating** (Review record)
   - Customer→Trainer: 5-star + review (public)
   - Trainer→Customer: 9-point scale (private, used for safety score)
   - Booking reference
   - Flagging & admin review

---

## 🔐 Security Checklist

- ✅ JWT authentication (Bearer token)
- ✅ Bcrypt password hashing (10 salt rounds)
- ✅ CORS protection
- ✅ Rate limiting on auth endpoints
- ✅ SQL/MongoDB injection prevention
- ✅ Helmet.js security headers
- ✅ HTTPS/SSL in production
- ✅ Sensitive data encryption
- ✅ PII protection (Aadhaar encrypted)
- 🔲 2FA for trainers (P2)
- 🔲 End-to-end encrypted chat (P2)

---

## 📱 User Flows

### Trainer Onboarding
```
1. Register (email, phone, name)
2. Upload certifications
3. Configure services (price, type, duration)
4. Set availability (working hours)
5. Add payment details (bank, GST)
6. Choose monetization (Model A or B)
7. Admin reviews & verifies (24-hour SLA)
8. Profile goes live in marketplace
```

### Customer Booking
```
1. Register & set fitness goals
2. Search trainers (by specialty, location, rating)
3. View trainer profile & ratings
4. Select service tier & time slot
5. Confirm booking & pay
6. Chat with trainer before session
7. Verify attendance (QR or app)
8. Trainer logs workout details
9. Both rate each other
10. Funds released to trainer (with 1-day buffer)
```

### No-Show Scenario
```
Day 1: Session scheduled
Day 1-7: Session status = "In-Progress"
Day 7: Auto-mark as "No-Show" if not verified
Day 7: 
  - Refund issued to customer (100%)
  - Penalty charged to trainer (100%)
  - Dispute created
  - Trainer reputation hit
  - If 3+ no-shows in 30 days: Account suspended
```

---

## 💳 Payment Flow

### Escrow System
```
Customer books → Money held by platform
↓
Session happens & trainer logs details
↓
1 day passes (buffer for disputes)
↓
Trainer clicks "release funds"
↓
Money transferred to trainer's wallet
↓
Trainer can request payout (min ₹100)
↓
Money transferred to bank (1-2 business days)
```

### No-Show Refund
```
Day 7: System auto-detects no-show
↓
Customer receives 100% refund (instant)
↓
Trainer charged 100% penalty (to wallet balance)
↓
If wallet goes negative, charge to payment method on file
```

---

## 🎮 Gamification Elements

### Trainer Badges
- 🏆 **Verified**: Passed KYC
- 🌟 **Expert Verified**: Advanced certifications
- ⭐ **Consistent Excellence**: 4.5+ rating, 50+ reviews
- 🎯 **Client Results**: 80%+ clients achieve goals
- 📈 **Growth Mentor**: Clients avg 20%+ progress
- 🏅 **Trusted Trainer**: Zero no-shows, zero disputes
- 💪 **Master Coach**: 3+ years on platform

### Customer Badges
- 🔥 **Consistent Athlete**: 4-week session streak
- 💎 **Transformation**: 10% progress to goal
- 🎖️ **Perfect Record**: Zero no-shows in 30 days
- 👑 **Multi-Coach Master**: Working with 3+ trainers

### Milestones
- 100th session
- 1-month streaks
- Goal achievement
- New personal records (auto-celebrated)

---

## 📞 Admin Dashboard

### Functions
1. **Verification Queue**
   - Pending trainers (real-time count)
   - SLA monitoring (24-hour target)
   - Approve/reject with reasons
   - Trainer info review

2. **Analytics**
   - Active users (trainers, customers)
   - Revenue metrics
   - Booking completion rate
   - No-show statistics
   - Rating trends

3. **Disputes**
   - Auto-resolved (count)
   - Manual review (count)
   - Resolution status

4. **Trainer Management**
   - Suspend (non-payment, violations) - 48hr notice
   - Ban (fraud, abuse) - permanent, manual review only
   - Warning system

---

## ⚡ Critical Rules

### 7-Day No-Show Rule
- If session not marked "attended" by day 7 at 00:00
- System auto-marks as no-show
- Instant refund to customer
- Instant penalty to trainer
- Counts toward suspension (3+ in 30 days = automatic suspension)

### 1-Day Grace Period (Model B Only)
- Subscription payment due: 1st of month
- Grace period: Until end of day 2
- On day 2 at 00:00: Auto-suspend if not paid
- Auto-suspend is visible (trainer can appeal in 48 hours)

### Data Siloization
- By default: Trainer A sees ONLY their contract with customer
- Toggle: "Share All Data with Trainers"
  - When ON: All trainers see all customer data
  - When OFF: Each trainer siloed
- This prevents trainers from gaming the system

---

## 🚀 Deployment Checklist

### Before Launch
- [ ] MongoDB production instance (Atlas)
- [ ] AWS S3 bucket configured
- [ ] Razorpay production account
- [ ] SSL certificate for domain
- [ ] Email service (SendGrid/SMTP)
- [ ] SMS service (Twilio - future)
- [ ] Load testing (1000+ concurrent users)
- [ ] Security audit
- [ ] Database backup strategy
- [ ] Monitoring & alerts (Sentry, CloudWatch)
- [ ] CDN for static assets (CloudFlare)

### Deployment Options
1. **AWS EC2 + RDS** (Recommended)
   - Full control, scalable, cost-effective
   - Estimated: $200-500/month

2. **Docker + Kubernetes** (Advanced)
   - Auto-scaling, managed
   - Estimated: $500-1000/month

3. **Vercel (Frontend) + Heroku (Backend)** (Easiest)
   - No DevOps needed, high pricing
   - Estimated: $500-2000/month

---

## 📊 Sample Metrics Dashboard

```
Platform Health:
├─ Active Users: 30 trainers, 450 customers
├─ Bookings This Week: 156
├─ Cancellation Rate: 5.2%
├─ No-Show Rate: 2.1%
├─ Average Rating: 4.4/5 stars

Financial:
├─ Revenue (Gross): ₹2,34,000
├─ Trainer Payouts: ₹1,98,000
├─ Platform Fee: ₹36,000
├─ Pending Disputes: ₹5,000 (2 cases)

Operational:
├─ Pending Verifications: 3
├─ Verification SLA: 95% (within 24 hrs)
├─ Customer Support Issues: 8 open
└─ System Uptime: 99.8%
```

---

## 🎓 Learning Resources

### Tech Stack Docs
- **Express.js**: https://expressjs.com
- **Next.js**: https://nextjs.org
- **MongoDB**: https://docs.mongodb.com
- **Socket.io**: https://socket.io/docs
- **Razorpay**: https://razorpay.com/docs
- **Tailwind CSS**: https://tailwindcss.com

### Best Practices
- **Clean Code**: https://cleancode.studio
- **API Design**: https://restfulapi.net
- **Database**: https://use-the-index-luke.com
- **Security**: https://owasp.org/www-project-top-ten

---

## ❓ FAQs

**Q: Can a customer hire multiple trainers?**
A: Yes! Multi-trainer model is a core feature. Data is siloed by default.

**Q: What happens if a trainer no-shows?**
A: Auto-marked on day 7, customer gets instant refund, trainer gets penalty + reputation hit.

**Q: How do trainers get paid?**
A: Funds held for 1 day (escrow), then released to wallet. Minimum ₹100 payout.

**Q: Is the app offline-capable?**
A: P1 has online-first. Offline support (P2) with background sync.

**Q: What's the verification SLA?**
A: 24 hours. Admin must approve/reject within 24 hrs. Trainers can't be booked until verified.

**Q: Can users delete their data?**
A: P2 feature (GDPR compliance). Data export available.

---

## 🎯 Success Metrics (Year 1)

```
Users:
├─ Customers: 50,000
├─ Trainers: 2,000
└─ Geographic reach: 10 cities

Engagement:
├─ Monthly active users: 35,000
├─ Avg sessions per customer: 8/month
├─ Customer retention (30-day): 70%
└─ NPS (Net Promoter Score): >50

Financial:
├─ Monthly recurring revenue: ₹500K+
├─ Average order value: ₹3,500
├─ Customer lifetime value: ₹25K+
└─ Trainer lifetime value: ₹150K+

Quality:
├─ Average rating: 4.5+/5 stars
├─ No-show rate: <3%
├─ Dispute rate: <1%
└─ Uptime: 99.9%
```

---

**Your TrainerFlow Pro platform is ready. Let's build something amazing!** 🚀

---

*Last Updated: December 24, 2025*  
*Status: Ready for Development*  
*Launch Target: April 1, 2026*
