# TrainerFlow Pro - Frontend (Next.js)

## Project Structure

```
frontend/
├── app/                    # Next.js 13+ App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── (auth)/            # Auth routes
│   ├── (trainer)/         # Trainer dashboard routes
│   ├── (customer)/        # Customer dashboard routes
│   └── (admin)/           # Admin dashboard routes
├── components/            # Reusable components
│   ├── ui/               # UI primitives
│   ├── forms/            # Form components
│   ├── layouts/          # Layout components
│   └── features/         # Feature-specific components
├── lib/                  # Utilities & helpers
│   ├── api.ts           # API client
│   ├── hooks/           # Custom React hooks
│   ├── store/           # Zustand stores
│   └── utils.ts         # Utility functions
├── public/              # Static assets
├── styles/              # Global styles
├── types/               # TypeScript types
└── .env.local           # Local env variables
```

## Setup Instructions

### Prerequisites
- Node.js v18+
- npm or yarn

### Installation

```bash
cd frontend
npm install
```

### Configuration

Create `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

### Running the Application

**Development:**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

**Production Build:**
```bash
npm run build
npm start
```

## Key Features (P1)

### Authentication
- Trainer registration & login
- Customer registration & login
- JWT token management
- Protected routes (middleware)

### Trainer Dashboard
- Profile management
- Service offerings setup
- Availability calendar
- Booking history
- Earnings & wallet
- Client management
- Session logging
- Ratings & reviews

### Customer Dashboard
- Profile & fitness goals
- Trainer search & discovery
- Marketplace browsing
- Booking management
- Multi-trainer management
- Workout tracking
- Chat with trainers
- Ratings & reviews

### Marketplace
- Trainer search with filters
- Trainer profile cards
- Service tier display
- Availability calendar
- Rating display
- Quick booking flow

### Shared Features
- In-app chat system
- Real-time notifications
- Payment integration
- Calendar UI
- File upload handling
- Responsive design (mobile-first)

### Admin Dashboard
- Verification queue
- Trainer management
- Analytics & metrics
- Dispute resolution
- System monitoring

## Core Components (P1)

```typescript
// Authentication
<LoginForm />
<SignupForm />
<ProtectedRoute />

// Marketplace
<TrainerSearchBar />
<TrainerCard />
<TrainerProfile />
<BookingFlow />

// Dashboard
<DashboardLayout />
<TrainerDashboard />
<CustomerDashboard />
<AdminDashboard />

// Chat
<ChatWindow />
<ChatMessage />
<MediaUpload />

// Calendar
<AvailabilityCalendar />
<BookingCalendar />
<SessionScheduler />

// Shared
<Header />
<Navigation />
<Footer />
<LoadingSpinner />
<Toast Notifications />
```

## Styling

Using **Tailwind CSS** with custom color palette:
- Primary: Sky blue (`#0ea5e9`)
- Accent: Pink (`#ec4899`)
- Success: Green (`#10b981`)
- Danger: Red (`#ef4444`)

## API Integration

Using **Axios** with automatic JWT token injection in headers.

```typescript
// lib/api.ts
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

// Auto-add JWT token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

## State Management

Using **Zustand** for global state:

```typescript
// store/authStore.ts
export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  setUser: (user) => set({ user }),
  setToken: (token) => set({ token }),
}));
```

## Real-Time Features

Using **Socket.IO** for chat and notifications:

```typescript
const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL);

socket.on('receive_message', (data) => {
  // Handle incoming message
});
```

## Deployment

### Vercel (Recommended)
```bash
vercel deploy
```

### Docker
```bash
docker build -t trainerflow-frontend .
docker run -p 3000:3000 trainerflow-frontend
```

## Performance Optimization

- Image optimization with Next.js Image
- Code splitting with dynamic imports
- Lazy loading of components
- Caching strategies with React Query
- SEO optimization with Next.js Meta tags

## Testing

```bash
npm test
```

## Status

**Phase**: Development (P1)  
**Target Launch**: April 1, 2026
