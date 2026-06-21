# 🎓 DSEU Complaint Management System

> **Delhi Skill and Entrepreneurship University** — एक Full-Stack Web Application जो Student Grievance Management को Digital बनाता है।

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Pages & Features](#pages--features)
5. [Authentication Flow](#authentication-flow)
6. [Firestore Database Schema](#firestore-database-schema)
7. [Components Breakdown](#components-breakdown)
8. [Framer Motion Animations](#framer-motion-animations)
9. [Environment Variables](#environment-variables)
10. [Installation & Setup](#installation--setup)
11. [Deployment](#deployment)
12. [Color Theme & Design System](#color-theme--design-system)

---

## 🌟 Project Overview

DSEU Complaint Management System एक modern web application है जिसमें:

- **Home Page** — Navbar, Announcements, Faculty Info, Login Section, Partners, Footer
- **Student Dashboard** — Complaints add/delete/review, history, all complaints
- **Teacher Dashboard** — Student complaints list, resolve/pending toggle
- **Director Dashboard** — Full complaint overview with status tracking

---

## 🛠 Tech Stack

| Category | Technology | Purpose |
|---|---|---|
| **Framework** | Next.js 14 (App Router) | SSR, routing, API routes |
| **Styling** | Tailwind CSS | Utility-first responsive styling |
| **Animations** | Framer Motion | Page transitions, scroll animations |
| **Auth** | Firebase Authentication | Email/password + Google login |
| **Email Verification** | Firebase Auth (sendEmailVerification) | Account email confirm |
| **Database** | Firestore (NoSQL) | Real-time complaint storage |
| **Storage** | Firebase Storage | Profile images (optional) |
| **Icons** | Lucide React | UI icons throughout app |
| **Notifications** | React Hot Toast | Toast messages |
| **Forms** | React Hook Form + Zod | Form validation |
| **State** | Zustand | Global auth/complaint state |
| **Fonts** | Google Fonts (Inter + Poppins) | Typography |

---

## 📁 Project Structure

```
dseu-complaint-system/
│
├── app/                              # Next.js App Router
│   ├── layout.tsx                    # Root layout with providers
│   ├── page.tsx                      # Home page
│   ├── globals.css                   # Global styles + Tailwind
│   │
│   ├── (auth)/                       # Auth group layout
│   │   ├── login/
│   │   │   └── page.tsx              # Login page (student/teacher/director)
│   │   ├── register/
│   │   │   └── page.tsx              # Student registration
│   │   └── verify-email/
│   │       └── page.tsx              # Email verification pending page
│   │
│   ├── student/                      # Student protected routes
│   │   ├── layout.tsx                # Student layout with sidebar
│   │   ├── dashboard/
│   │   │   └── page.tsx              # My Complaint, History, All Complaints
│   │   └── profile/
│   │       └── page.tsx              # Student profile
│   │
│   ├── teacher/                      # Teacher protected routes
│   │   ├── layout.tsx
│   │   └── dashboard/
│   │       └── page.tsx              # Teacher complaint list
│   │
│   ├── director/                     # Director protected routes
│   │   ├── layout.tsx
│   │   └── dashboard/
│   │       └── page.tsx              # Director full overview
│   │
│   └── api/                          # Next.js API routes
│       ├── complaints/
│       │   ├── route.ts              # GET all, POST new complaint
│       │   └── [id]/
│       │       └── route.ts          # PATCH status, DELETE complaint
│       └── auth/
│           └── verify/
│               └── route.ts          # Email verification helper
│
├── components/                       # Reusable UI components
│   │
│   ├── layout/
│   │   ├── Navbar.tsx                # Top navigation with DSEU logo
│   │   ├── Footer.tsx                # Footer with links
│   │   └── Sidebar.tsx               # Dashboard sidebar (role-based)
│   │
│   ├── home/
│   │   ├── AnnouncementBanner.tsx    # Scrolling ticker
│   │   ├── FacultySection.tsx        # 3 head teachers cards
│   │   ├── LoginSection.tsx          # Student/Teacher/Director login tabs
│   │   ├── PartnersSection.tsx       # 5 partner company logos
│   │   └── HeroSection.tsx           # (optional) Hero above announcements
│   │
│   ├── complaints/
│   │   ├── AddComplaintModal.tsx     # Modal form to add new complaint
│   │   ├── ComplaintCard.tsx         # Individual complaint display card
│   │   ├── ComplaintList.tsx         # List renderer with filters
│   │   ├── StatusBadge.tsx           # "Solved" / "Pending" badge
│   │   └── DeleteConfirmModal.tsx    # Confirm before delete
│   │
│   ├── dashboard/
│   │   ├── StudentDashboard.tsx      # 3-tab student view
│   │   ├── TeacherDashboard.tsx      # Teacher resolve panel
│   │   ├── DirectorDashboard.tsx     # Director overview
│   │   └── StatsCard.tsx             # Count summary cards
│   │
│   ├── auth/
│   │   ├── GoogleSignInButton.tsx    # Google OAuth button
│   │   ├── AuthForm.tsx              # Reusable email/password form
│   │   ├── RoleSelector.tsx          # Student / Teacher / Director tabs
│   │   └── ProtectedRoute.tsx        # Route guard HOC
│   │
│   └── ui/
│       ├── Button.tsx                # Custom button variants
│       ├── Input.tsx                 # Form input with label
│       ├── Modal.tsx                 # Base modal wrapper
│       ├── Loader.tsx                # Animated loading spinner
│       ├── Tabs.tsx                  # Tab switcher component
│       └── Avatar.tsx                # User avatar with initials
│
├── lib/
│   ├── firebase/
│   │   ├── config.ts                 # Firebase initialization
│   │   ├── auth.ts                   # Auth helper functions
│   │   ├── firestore.ts              # Firestore CRUD helpers
│   │   └── storage.ts                # Firebase Storage helpers
│   │
│   ├── hooks/
│   │   ├── useAuth.ts                # Auth state hook
│   │   ├── useComplaints.ts          # Complaint CRUD hook
│   │   ├── useRole.ts                # User role detection hook
│   │   └── useRealtime.ts            # Firestore real-time listener
│   │
│   ├── store/
│   │   ├── authStore.ts              # Zustand auth store
│   │   └── complaintStore.ts         # Zustand complaint store
│   │
│   ├── validators/
│   │   ├── complaintSchema.ts        # Zod schemas for complaints
│   │   └── authSchema.ts             # Zod schemas for auth forms
│   │
│   └── utils/
│       ├── formatDate.ts             # Date formatting utils
│       ├── constants.ts              # App-wide constants
│       └── roleConfig.ts             # Teacher/Director credentials config
│
├── public/
│   ├── dseu-logo.png                 # Official DSEU logo
│   ├── partners/                     # Partner company logos
│   │   ├── company1.png
│   │   ├── company2.png
│   │   ├── company3.png
│   │   ├── company4.png
│   │   └── company5.png
│   └── faculty/                      # Head teacher photos
│       ├── head1.jpg
│       ├── head2.jpg
│       └── head3.jpg
│
├── types/
│   ├── complaint.ts                  # Complaint TypeScript types
│   ├── user.ts                       # User role types
│   └── index.ts                      # Barrel exports
│
├── middleware.ts                     # Next.js route protection middleware
├── .env.local                        # Environment variables (not committed)
├── .env.example                      # Sample env file (committed)
├── next.config.js                    # Next.js configuration
├── tailwind.config.ts                # Tailwind theme config
├── tsconfig.json                     # TypeScript config
└── package.json                      # Dependencies
```

---

## 📄 Pages & Features

### 🏠 Home Page (`/`)

#### 1. Navbar
```
[DSEU Logo]  ..................  [About] [Contact Us] [Locations] [Academic]
```
- Sticky top navigation
- Logo left, links right
- Mobile hamburger menu (Framer Motion slide-in)
- Active link highlight with smooth underline animation

#### 2. Announcement Banner
- Horizontal marquee / ticker — news moves **right → left**
- Example: *"Admissions Open 2024-25 | Results Declared | New Skill Courses Added"*
- Pause on hover
- Framer Motion `animate={{ x: [0, -100%] }}` infinite loop

#### 3. Faculty / Head Teacher Section
- 3 cards side by side (grid-cols-3 on desktop, stacked on mobile)
- Each card contains:
  - Photo avatar
  - Name
  - Designation (e.g., "Head of Department – CSE")
  - Short bio / quote
  - Contact email
- Scroll-triggered fade-in animation

#### 4. Login / Sign-up Section
```
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│   STUDENT   │  │   TEACHER   │  │   DIRECTOR  │
│  Login/Reg  │  │  Login only │  │  Login only │
└─────────────┘  └─────────────┘  └─────────────┘
```
- Tab switcher (Student / Teacher / Director)
- Student: Email + Password + Google Sign-in + Register option
- Teacher: College-provided email + password only
- Director: Unique director ID + password only
- Framer Motion tab transition animation

#### 5. Our Partners Section
- 5 partner company logos with names
- Horizontal flex row, centered
- Hover scale animation
- Companies (placeholder): TCS, Infosys, Wipro, NASSCOM, Google India

#### 6. Footer
```
[DSEU Logo]                          [Quick Links]
Delhi Skill and Entrepreneurship     → About DSEU
University                           → Academic Programs
© 2024 DSEU. All Rights Reserved.   → Campus Map
                                     → Contact Us
                                     → Grievance Portal
```

---

### 🎓 Student Dashboard (`/student/dashboard`)

#### Tab 1 — My Complaints
- **Add Complaint** button → opens modal
  - Fields: Title, Category, Description, Priority (Low/Medium/High)
- List of student's own complaints
- Each complaint card has:
  - Title + Description
  - Status badge: `🟡 Pending` | `🟢 Solved`
  - Date submitted
  - **Delete** button (with confirm modal)
  - **View Detail** to see full complaint + teacher response

#### Tab 2 — Complaint History
- Chronological list of student's all past complaints
- Filter by: All | Solved | Pending
- Solved complaints shown with green border
- Pending complaints shown with yellow border

#### Tab 3 — All Student Complaints
- Read-only list of complaints from ALL students
- Shows: Title, Category, Status, Date (no personal details of other students)
- Used for awareness — student can see if same issue raised by others

---

### 👨‍🏫 Teacher Dashboard (`/teacher/dashboard`)

- List of **all student complaints** assigned to their department
- Each complaint card shows:
  - Student name + Roll No
  - Complaint title & description
  - Date submitted
  - Current status
  - Two action buttons:
    - `✅ Mark as Resolved` — updates Firestore status to `solved`
    - `⏳ Mark as Pending` — reverts to pending if needed
- Filter by: All | Pending | Resolved
- Real-time updates via Firestore `onSnapshot`

---

### 🏛 Director Dashboard (`/director/dashboard`)

- **Overview Stats** at top:
  - Total Complaints | Solved | Pending | Today's New
- Full complaint list (all students, all departments)
- Each complaint shows:
  - Student info
  - Complaint details
  - Status (color coded)
  - Assigned teacher / department
- Export to CSV button (optional enhancement)
- Filter by Department, Date Range, Status

---

## 🔐 Authentication Flow

### Student Authentication

```
Register → Email/Password OR Google Sign-In
    ↓
Firebase sends Verification Email
    ↓
/verify-email page (pending screen)
    ↓
User clicks link in email
    ↓
emailVerified = true → Redirect to /student/dashboard
```

### Teacher Authentication

```
Login with College-provided Email + Password
    ↓
Firebase Auth (email/password)
    ↓
Firestore check: users/{uid}.role === "teacher"
    ↓
Redirect to /teacher/dashboard
```

> ⚠️ Teacher accounts are **pre-created** by admin. Self-registration NOT allowed.

### Director Authentication

```
Login with Unique Director Credentials
    ↓
Firebase Auth (email/password)
    ↓
Firestore check: users/{uid}.role === "director"
    ↓
Redirect to /director/dashboard
```

> ⚠️ Only ONE director account exists. Created manually in Firebase Console.

### Middleware Route Protection (`middleware.ts`)

```typescript
// Protect routes based on role
/student/* → only role === "student"
/teacher/* → only role === "teacher"
/director/* → only role === "director"

// Unverified students → redirect to /verify-email
// Unauthenticated users → redirect to /login
```

---

## 🗄 Firestore Database Schema

### Collection: `users`

```
users/
  {uid}/
    ├── uid: string
    ├── name: string
    ├── email: string
    ├── role: "student" | "teacher" | "director"
    ├── emailVerified: boolean
    ├── rollNo: string          // students only
    ├── department: string      // teachers only
    ├── photoURL: string | null
    └── createdAt: Timestamp
```

### Collection: `complaints`

```
complaints/
  {complaintId}/
    ├── id: string
    ├── studentId: string        // uid of student
    ├── studentName: string
    ├── studentRollNo: string
    ├── title: string
    ├── description: string
    ├── category: string         // e.g., "Infrastructure", "Faculty", "Hostel"
    ├── priority: "low" | "medium" | "high"
    ├── status: "pending" | "solved"
    ├── resolvedBy: string | null  // teacher uid
    ├── resolvedAt: Timestamp | null
    ├── teacherNote: string | null // teacher's response note
    ├── createdAt: Timestamp
    └── updatedAt: Timestamp
```

### Collection: `announcements`

```
announcements/
  {announcementId}/
    ├── id: string
    ├── text: string
    ├── active: boolean
    └── createdAt: Timestamp
```

---

## 🧩 Components Breakdown

### `Navbar.tsx`
```tsx
// Features:
// - useScrollPosition hook for sticky shadow
// - Mobile menu with Framer Motion AnimatePresence
// - Active route detection with usePathname()
// - Shows user avatar + logout if logged in
```

### `AnnouncementBanner.tsx`
```tsx
// Features:
// - Fetches active announcements from Firestore
// - Framer Motion marquee: animate={{ x: ["0%", "-100%"] }}
// - transition: { repeat: Infinity, duration: 20, ease: "linear" }
// - Pause on hover with whileHover={{ animationPlayState: "paused" }}
```

### `ComplaintCard.tsx`
```tsx
// Props:
interface ComplaintCardProps {
  complaint: Complaint;
  role: "student" | "teacher" | "director";
  onDelete?: (id: string) => void;
  onStatusChange?: (id: string, status: "solved" | "pending") => void;
}
// Features:
// - Role-based action buttons
// - Framer Motion layout animation on delete
// - Status color coding
```

### `AddComplaintModal.tsx`
```tsx
// Features:
// - React Hook Form + Zod validation
// - Fields: title, category (dropdown), description (textarea), priority
// - Firestore addDoc on submit
// - Success toast via react-hot-toast
// - Framer Motion modal open/close animation
```

### `ProtectedRoute.tsx`
```tsx
// HOC that:
// 1. Checks Firebase auth state
// 2. Checks Firestore role
// 3. Checks emailVerified for students
// 4. Redirects appropriately
// 5. Shows loader during auth check
```

### `StatsCard.tsx`
```tsx
// Animated counter card for director dashboard
// Uses Framer Motion useMotionValue + useTransform
// Counts up from 0 to value on mount
```

---

## 🎬 Framer Motion Animations

### Page Transitions
```tsx
// app/layout.tsx — wrap pages with:
const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, y: -20 }
};
```

### Scroll Animations (Faculty Cards, Partners)
```tsx
// Use whileInView for scroll-triggered reveals
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5, delay: index * 0.15 }}
>
```

### Announcement Ticker
```tsx
<motion.div
  animate={{ x: ["0%", "-50%"] }}
  transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
>
  {/* Duplicate content for seamless loop */}
  {announcements}{announcements}
</motion.div>
```

### Tab Switcher (Login Section)
```tsx
<AnimatePresence mode="wait">
  <motion.div
    key={activeTab}
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.25 }}
  >
    {/* Tab content */}
  </motion.div>
</AnimatePresence>
```

### Modal Open/Close
```tsx
<AnimatePresence>
  {isOpen && (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="modal-overlay"
    >
      {children}
    </motion.div>
  )}
</AnimatePresence>
```

### Complaint Card List (Stagger)
```tsx
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
};
const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 }
};
```

---

## 🔑 Environment Variables

Create `.env.local` in project root:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Director Credentials (used for role seeding only - not exposed in client)
DIRECTOR_EMAIL=director@dseu.ac.in
DIRECTOR_UID=manually_set_in_firestore

# App Config
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_COLLEGE_NAME=Delhi Skill and Entrepreneurship University
```

> ⚠️ Never commit `.env.local` — it's in `.gitignore` by default.

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+
- npm / yarn / pnpm
- Firebase project created at [console.firebase.google.com](https://console.firebase.google.com)

### Step 1 — Clone & Install

```bash
git clone https://github.com/your-username/dseu-complaint-system.git
cd dseu-complaint-system
npm install
```

### Step 2 — Firebase Setup

```bash
# Enable in Firebase Console:
# 1. Authentication → Sign-in methods:
#    ✅ Email/Password
#    ✅ Google

# 2. Firestore Database → Create database (production mode)

# 3. Set Firestore Security Rules:
```

```
// firestore.rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Users can read/write their own profile
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }

    // Students can create complaints; read all; delete only their own
    match /complaints/{complaintId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null
        && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == "student";
      allow delete: if request.auth.uid == resource.data.studentId;
      allow update: if request.auth != null
        && (get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == "teacher"
            || get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == "director"
            || request.auth.uid == resource.data.studentId);
    }

    // Announcements — anyone can read, only admin writes
    match /announcements/{id} {
      allow read: if true;
      allow write: if false; // Manage from Firebase Console
    }
  }
}
```

### Step 3 — Create Teacher & Director Accounts

```
In Firebase Console → Authentication → Add User:
  Teacher: teacher@dseu.ac.in | password: (college-set)
  Director: director@dseu.ac.in | password: (unique-secure)

Then in Firestore → users collection → Add document manually:
  uid: (copy from Authentication tab)
  role: "teacher" | "director"
  name: "Prof. XYZ" | "Director Name"
  email: teacher@dseu.ac.in
```

### Step 4 — Run Locally

```bash
cp .env.example .env.local
# Fill in your Firebase credentials

npm run dev
# → http://localhost:3000
```

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel login
vercel --prod
```

Add all `NEXT_PUBLIC_*` environment variables in **Vercel Dashboard → Settings → Environment Variables**.

### Deploy to Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy --only hosting
```

---

## 🎨 Color Theme & Design System

```css
/* tailwind.config.ts */
colors: {
  dseu: {
    primary: "#1B3A6B",     /* Deep Navy Blue — DSEU brand */
    secondary: "#E8B84B",   /* Gold/Amber — accent */
    accent: "#2E86C1",      /* Sky Blue — links, buttons */
    success: "#27AE60",     /* Green — solved status */
    warning: "#F39C12",     /* Orange — pending status */
    danger: "#E74C3C",      /* Red — delete, error */
    light: "#F4F6F9",       /* Light background */
    dark: "#1A202C",        /* Dark text */
  }
}
```

### Typography

| Element | Font | Size | Weight |
|---|---|---|---|
| Headings | Poppins | 2xl–5xl | 700 |
| Body | Inter | base | 400 |
| Labels | Inter | sm | 500 |
| Badges | Inter | xs | 600 |

---

## 📦 Key Dependencies

```json
{
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "framer-motion": "^11.0.0",
    "firebase": "^10.12.0",
    "zustand": "^4.5.0",
    "react-hook-form": "^7.51.0",
    "zod": "^3.23.0",
    "@hookform/resolvers": "^3.3.0",
    "lucide-react": "^0.378.0",
    "react-hot-toast": "^2.4.0",
    "date-fns": "^3.6.0"
  },
  "devDependencies": {
    "typescript": "^5.4.0",
    "tailwindcss": "^3.4.0",
    "@types/react": "^18.3.0",
    "eslint": "^8.57.0",
    "eslint-config-next": "^14.2.0"
  }
}
```

---

## 🔄 Data Flow Summary

```
Student Submits Complaint
        ↓
Firestore: complaints/{id} created (status: "pending")
        ↓
Teacher Dashboard: onSnapshot listener updates in real-time
        ↓
Teacher clicks "Resolve"
        ↓
Firestore: status → "solved", resolvedBy → teacher uid
        ↓
Student Dashboard: complaint shows 🟢 Solved
        ↓
Director Dashboard: sees all updates across board
```

---

## 🧪 Optional Enhancements

- [ ] **Push Notifications** — Firebase Cloud Messaging when complaint is resolved
- [ ] **Email Notifications** — Firebase Extensions (Trigger Email) to notify student
- [ ] **Analytics** — Firebase Analytics for complaint trends
- [ ] **CSV Export** — Director can download complaint reports
- [ ] **Dark Mode** — Tailwind `dark:` classes + next-themes
- [ ] **PWA** — next-pwa for offline support
- [ ] **Admin Panel** — separate route for seeding teacher accounts

---

## 👨‍💻 Author

**DSEU Web Development Project**
Built with ❤️ for Delhi Skill and Entrepreneurship University

---

*Last Updated: April 2026*
