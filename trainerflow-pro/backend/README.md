# TrainerFlow Pro - Backend API

## Setup Instructions

### Prerequisites
- Node.js v16+
- MongoDB 4.4+
- npm or yarn

### Installation

```bash
cd backend
npm install
```

### Configuration

1. Copy `.env.example` to `.env`
2. Update environment variables (MongoDB, JWT secret, Razorpay keys, etc.)

### Running the Server

**Development:**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

### API Endpoints (To Be Documented)

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh` - Refresh token

#### Trainers
- `POST /api/trainers/register` - Trainer registration
- `GET /api/trainers` - List all verified trainers
- `GET /api/trainers/:id` - Get trainer profile
- `PUT /api/trainers/:id` - Update trainer profile
- `POST /api/trainers/:id/verify` - Admin: Verify trainer

#### Customers
- `GET /api/customers/:id` - Get customer profile
- `PUT /api/customers/:id` - Update customer profile
- `GET /api/customers/:id/trainers` - Get customer's trainers

#### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get user's bookings
- `PUT /api/bookings/:id` - Update booking
- `POST /api/bookings/:id/verify-attendance` - QR/Approval verification
- `POST /api/bookings/:id/close-session` - Log workout details

#### Chat
- `GET /api/chat/:trainerId/:customerId` - Get chat history
- `POST /api/chat/:trainerId/:customerId/message` - Send message
- `POST /api/chat/:trainerId/:customerId/upload` - Upload media

#### Payments
- `POST /api/payments/order` - Create Razorpay order
- `POST /api/payments/verify` - Verify payment
- `GET /api/payments/wallet` - Get wallet balance
- `POST /api/payments/payout` - Request payout

#### Admin
- `GET /api/admin/verification-queue` - Get pending verifications
- `GET /api/admin/analytics` - Dashboard analytics
- `GET /api/admin/disputes` - Get disputes
- `POST /api/admin/disputes/:id/resolve` - Resolve dispute

#### Ratings
- `POST /api/ratings/trainer` - Rate trainer
- `POST /api/ratings/customer` - Rate customer (trainer side)
- `GET /api/ratings/trainer/:id` - Get trainer ratings

### Database Schema (Planned)

```
Users
├── Trainers
├── Customers
├── Admin

Trainers
├── Profile
├── Certifications
├── Services (Online Basic, Dedicated, In-Person)
├── Availability
├── Ratings
└── Disputes

Customers
├── Profile
├── Goals
├── Trainers (active contracts)
├── Bookings
├── Ratings
└── Blocks

Bookings
├── Session details
├── Attendance verification
├── Workout logs
├── Disputes
└── Ratings

Chat
├── Messages
├── Attachments
└── Read status

Payments
├── Transactions
├── Wallet
├── Disputes
└── Payouts

Admin
├── Verification queue
├── Analytics
├── Suspensions/Bans
└── Dispute resolution logs
```

### WebSocket Events (Chat & Real-time)

- `join_chat` - User joins a chat room
- `send_message` - Send message
- `receive_message` - Receive message
- `typing_indicator` - Show typing status
- `user_online` - User comes online
- `user_offline` - User goes offline

### Testing

```bash
npm test
```

### Deployment

- AWS EC2 / Heroku / DigitalOcean
- MongoDB Atlas (production database)
- AWS S3 (file storage)
- CloudFlare CDN (static assets)

---

**Status**: Under Development  
**Target Launch**: April 1, 2026
