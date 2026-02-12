# Complete Full-Stack Store Rating Application - AI Development Prompt

## Project Overview
Build a complete, production-ready full-stack web application for a store rating platform with an exceptional, modern UI that will stand out in an internship selection process. The application must have a colorful, engaging design with smooth animations, intuitive UX, and professional polish.

---

## Technical Requirements

### Backend Stack
- **Framework**: NestJS (TypeScript)
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT with bcrypt
- **Validation**: class-validator, class-transformer

### Frontend Stack
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **Icons**: Lucide React
- **Routing**: React Router v6
- **State Management**: React Context API + React Query
- **Charts**: Recharts for data visualization
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod validation
- **HTTP Client**: Axios

---

## Design Requirements - CRITICAL FOR SUCCESS

### Color Scheme & Theme
Create a vibrant, modern design system with:

**Primary Palette:**
- Primary: Vibrant Blue (#3B82F6) to Purple (#8B5CF6) gradient
- Secondary: Emerald Green (#10B981)
- Accent: Amber/Orange (#F59E0B)
- Success: Green (#22C55E)
- Warning: Yellow (#EAB308)
- Error: Red (#EF4444)
- Background: Gradient from light blue (#EFF6FF) to light purple (#F5F3FF)

**Dark Mode Support:**
- Dark background with gradient overlay
- Neon accent colors
- Glass morphism effects

### UI/UX Principles
1. **Glass Morphism**: Use frosted glass effects for cards and modals
2. **Smooth Animations**: 
   - Page transitions
   - Hover effects
   - Loading states
   - Success/error feedback
3. **Micro-interactions**: Button clicks, form submissions, rating stars
4. **Responsive Design**: Perfect on mobile, tablet, and desktop
5. **Professional Typography**: Inter or Poppins font family
6. **Consistent Spacing**: 8px grid system
7. **Shadows & Depth**: Layered design with elevation
8. **Color Psychology**: Use colors to convey meaning and emotion

### Component Design Standards

#### Buttons
- Gradient backgrounds with hover effects
- Ripple animation on click
- Loading spinner states
- Icon + text combinations
- Multiple variants: primary, secondary, outline, ghost

#### Cards
- Glass morphism with backdrop blur
- Subtle border glow
- Hover lift effect (translateY)
- Shadow depth on hover
- Rounded corners (12px-16px)

#### Forms
- Floating labels
- Icon prefixes
- Real-time validation with color feedback
- Smooth error message animations
- Progress indicators for multi-step forms

#### Tables/Lists
- Alternating row colors with gradient
- Hover highlight effects
- Sortable columns with animated icons
- Search/filter bar with live results
- Pagination with smooth transitions

#### Navigation
- Sticky header with blur background
- Active state indicators
- Smooth scroll behavior
- Mobile hamburger menu with slide animation
- Breadcrumbs for deep navigation

#### Dashboards
- Stat cards with gradient backgrounds and icons
- Animated counters (count up on load)
- Interactive charts with tooltips
- Quick action buttons
- Recent activity feed

#### Rating System
- Animated star rating (fill animation)
- Half-star support
- Color gradient based on rating (red→yellow→green)
- Hover preview before submitting
- Confirmation animation on submit

---

## Database Schema

```prisma
model User {
  id        Int      @id @default(autoincrement())
  name      String   @db.VarChar(60)
  email     String   @unique @db.VarChar(255)
  password  String
  address   String?  @db.VarChar(400)
  role      Role     @default(USER)
  storeId   Int?     @map("store_id")
  store     Store?   @relation(fields: [storeId], references: [id])
  ratings   Rating[]
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")

  @@map("users")
}

model Store {
  id        Int      @id @default(autoincrement())
  name      String   @db.VarChar(60)
  email     String   @unique @db.VarChar(255)
  address   String?  @db.VarChar(400)
  ratings   Rating[]
  owners    User[]
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")

  @@map("stores")
}

model Rating {
  id        Int      @id @default(autoincrement())
  userId    Int      @map("user_id")
  storeId   Int      @map("store_id")
  rating    Int      @db.SmallInt
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  store     Store    @relation(fields: [storeId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")

  @@unique([userId, storeId])
  @@map("ratings")
}

enum Role {
  ADMIN
  USER
  STORE_OWNER
}
```

---

## Functional Requirements

### Authentication & Authorization

#### Login Page
- Email and password fields with validation
- "Remember me" checkbox
- "Forgot password" link (optional)
- Social login placeholder (Google/GitHub icons)
- Animated background gradient
- Error messages with shake animation
- Success redirect with fade transition

#### Registration Page
- All fields with inline validation
- Password strength indicator (color bar)
- Terms & conditions checkbox
- Auto-login after successful registration
- Success message with confetti animation

### Role-Based Features

#### 1. System Administrator Dashboard

**Header Stats Cards:**
```
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│  👥 Total Users │ │  🏪 Total Stores│ │  ⭐ Total Ratings│
│      1,234      │ │       567       │ │      8,901      │
│   ↗ +12% MoM   │ │   ↗ +8% MoM    │ │   ↗ +23% MoM   │
└─────────────────┘ └─────────────────┘ └─────────────────┘
```

**Features:**
- Create new users (modal form with role selection)
- Create new stores (modal form)
- View/manage all users with filters:
  - Search by name, email, address
  - Filter by role (dropdown)
  - Sort by any column
  - Pagination
- View/manage all stores with filters
- User detail view (modal or slide-over panel)
- Store detail view with rating breakdown
- Export data (CSV download)
- Activity log/timeline

**UI Components Needed:**
- Data table with sorting, filtering, pagination
- Create user/store modal forms
- Stat cards with icons and trend indicators
- Search bar with auto-complete
- Filter dropdowns with multi-select
- Detail view panels
- Confirmation dialogs
- Toast notifications

#### 2. Normal User Dashboard

**Features:**
- Browse all stores in a grid/list view
- Search stores by name and address
- Filter and sort options
- Each store card shows:
  - Store name with icon
  - Address
  - Average rating (stars + number)
  - User's submitted rating (if any)
  - "Rate" or "Update Rating" button
- Rating modal:
  - Interactive star selector
  - Optional comment field
  - Submit/Cancel buttons
  - Success animation
- Profile section:
  - View/edit profile
  - Change password
  - My ratings history
- Dashboard stats:
  - Stores rated
  - Average rating given
  - Recent activity

**UI Components Needed:**
- Store cards with glass morphism
- Star rating component (interactive)
- Rating modal/dialog
- Search and filter bar
- Grid/List view toggle
- Profile settings page
- Password change form
- Activity timeline

#### 3. Store Owner Dashboard

**Features:**
- Overview stats:
  - Average rating (large display with trend)
  - Total ratings received
  - Rating distribution chart (1-5 stars)
  - Recent ratings timeline
- Ratings list:
  - User name
  - Rating value
  - Date submitted
  - Sort by date/rating
- Rating analytics:
  - Line chart showing rating trends over time
  - Bar chart for rating distribution
  - Top reviewers
- Profile management:
  - Update store details
  - Change password

**UI Components Needed:**
- Large rating display with animation
- Distribution chart (horizontal bars)
- Trend line chart
- Ratings table with user info
- Analytics dashboard
- Profile edit form

---

## Form Validations (Client & Server)

### All Forms Must Validate:
- **Name**: Min 20 characters, Max 60 characters
- **Address**: Max 400 characters
- **Password**: 8-16 characters, at least one uppercase letter and one special character
- **Email**: Standard email format

### Validation UX:
- Real-time validation on blur
- Color-coded feedback (green check, red X)
- Helpful error messages
- Disable submit until valid
- Loading state during submission
- Success feedback after submission

---

## API Endpoints Structure

### Authentication
```
POST   /auth/register
POST   /auth/login
POST   /auth/refresh
```

### Users (Admin only)
```
GET    /users              (with filters: name, email, address, role)
GET    /users/:id
POST   /users
PATCH  /users/password     (own password)
```

### Stores
```
GET    /stores             (with filters: name, address)
GET    /stores/:id
POST   /stores             (Admin only)
```

### Ratings
```
GET    /ratings/store/:storeId
POST   /ratings            { storeId, rating }
PATCH  /ratings/:id        { rating }
```

### Dashboard
```
GET    /dashboard/admin
GET    /dashboard/store-owner
GET    /dashboard/user
```

---

## Page-by-Page UI Specifications

### 1. Login Page
```
┌─────────────────────────────────────────────┐
│                                             │
│         Gradient Animated Background        │
│                                             │
│     ┌─────────────────────────────┐        │
│     │   🏪 StoreRate              │        │
│     │                             │        │
│     │   Welcome Back!             │        │
│     │                             │        │
│     │   Email                     │        │
│     │   [___________________]     │        │
│     │                             │        │
│     │   Password                  │        │
│     │   [___________________] 👁   │        │
│     │                             │        │
│     │   ☐ Remember me             │        │
│     │                             │        │
│     │   [      Login      ]       │        │
│     │                             │        │
│     │   Don't have an account?    │        │
│     │   Register here             │        │
│     └─────────────────────────────┘        │
│                                             │
└─────────────────────────────────────────────┘
```

### 2. Admin Dashboard
```
┌──────────────────────────────────────────────────────┐
│ 🏪 StoreRate | Dashboard  👤 Admin ▼ | 🔔 | 🌙 | ⚙️  │
├──────────────────────────────────────────────────────┤
│                                                      │
│ Dashboard > Overview                                 │
│                                                      │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐│
│ │👥 Users  │ │🏪 Stores │ │⭐Ratings │ │📊 Active ││
│ │  1,234   │ │   567    │ │  8,901   │ │   892    ││
│ │ ↗ +12%  │ │ ↗ +8%   │ │ ↗ +23%  │ │ ↗ +5%   ││
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘│
│                                                      │
│ ┌────────────────────┐ ┌──────────────────────────┐│
│ │ Recent Activity    │ │  Rating Trends           ││
│ │                    │ │                          ││
│ │ • User joined      │ │      [Line Chart]        ││
│ │ • New store added  │ │                          ││
│ │ • Rating submitted │ │                          ││
│ └────────────────────┘ └──────────────────────────┘│
│                                                      │
│ Quick Actions:                                       │
│ [+ Add User] [+ Add Store] [📊 View Reports]        │
│                                                      │
│ ┌─────────────────────────────────────────────────┐│
│ │ Users Management                    🔍 Search... ││
│ ├─────────────────────────────────────────────────┤│
│ │ Name ↕ | Email ↕ | Address | Role ↕ | Actions  ││
│ ├─────────────────────────────────────────────────┤│
│ │ John... | john@.. | 123...  | USER  | 👁 ✏️ 🗑️ ││
│ │ Jane... | jane@.. | 456...  | ADMIN | 👁 ✏️ 🗑️ ││
│ └─────────────────────────────────────────────────┘│
│                                                      │
└──────────────────────────────────────────────────────┘
```

### 3. User Store List Page
```
┌──────────────────────────────────────────────────────┐
│ 🏪 StoreRate | Stores  👤 User ▼ | 🔔 | 🌙 | ⚙️      │
├──────────────────────────────────────────────────────┤
│                                                      │
│ Discover Amazing Stores                              │
│                                                      │
│ 🔍 [Search stores by name or address...        ] 🎚️ │
│                                                      │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ │
│ │ 🏪 Store 1   │ │ 🏪 Store 2   │ │ 🏪 Store 3   │ │
│ │              │ │              │ │              │ │
│ │ Electronics  │ │ Fashion Hub  │ │ Food Court   │ │
│ │ 📍 Address   │ │ 📍 Address   │ │ 📍 Address   │ │
│ │              │ │              │ │              │ │
│ │ ⭐⭐⭐⭐⭐ 4.5  │ │ ⭐⭐⭐⭐☆ 4.0  │ │ ⭐⭐⭐⭐⭐ 4.8  │ │
│ │ (123 reviews)│ │ (89 reviews) │ │ (234 reviews)│ │
│ │              │ │              │ │              │ │
│ │ Your: ⭐⭐⭐⭐⭐│ │ Your: Not    │ │ Your: ⭐⭐⭐⭐☆│ │
│ │              │ │ rated yet    │ │              │ │
│ │ [Update]     │ │ [Rate Now]   │ │ [Update]     │ │
│ └──────────────┘ └──────────────┘ └──────────────┘ │
│                                                      │
└──────────────────────────────────────────────────────┘
```

### 4. Store Owner Dashboard
```
┌──────────────────────────────────────────────────────┐
│ 🏪 StoreRate | My Store  👤 Owner ▼ | 🔔 | 🌙 | ⚙️  │
├──────────────────────────────────────────────────────┤
│                                                      │
│ Electronics Store                                    │
│                                                      │
│ ┌────────────────────────────────────────────────┐  │
│ │         Your Average Rating                    │  │
│ │                                                │  │
│ │              ⭐ 4.7 / 5.0                      │  │
│ │         ⭐⭐⭐⭐⭐ (234 ratings)                 │  │
│ │                                                │  │
│ │              ↗ +0.3 this month                │  │
│ └────────────────────────────────────────────────┘  │
│                                                      │
│ ┌──────────────────┐ ┌───────────────────────────┐ │
│ │Rating Distribution│ │ Rating Trend              │ │
│ │                  │ │                           │ │
│ │ 5⭐ ████████ 45% │ │    [Line Chart]           │ │
│ │ 4⭐ ██████ 30%   │ │                           │ │
│ │ 3⭐ ████ 15%     │ │                           │ │
│ │ 2⭐ ██ 7%        │ │                           │ │
│ │ 1⭐ █ 3%         │ │                           │ │
│ └──────────────────┘ └───────────────────────────┘ │
│                                                      │
│ ┌─────────────────────────────────────────────────┐│
│ │ Recent Ratings                                  ││
│ ├─────────────────────────────────────────────────┤│
│ │ User | Rating | Date                           ││
│ ├─────────────────────────────────────────────────┤│
│ │ John | ⭐⭐⭐⭐⭐ | 2 days ago                    ││
│ │ Jane | ⭐⭐⭐⭐☆ | 5 days ago                    ││
│ └─────────────────────────────────────────────────┘│
│                                                      │
└──────────────────────────────────────────────────────┘
```

---

## Animation Specifications

### Page Load Animations
- Fade in + slide up for main content
- Stagger animation for card grids
- Skeleton loading states

### Interaction Animations
- Button hover: scale(1.05) + glow effect
- Card hover: translateY(-4px) + shadow increase
- Star rating: fill animation with color transition
- Form validation: shake for errors, checkmark for success
- Modal: backdrop blur + scale animation
- Toast notifications: slide in from top-right

### Micro-interactions
- Ripple effect on button clicks
- Number counter animation for stats
- Progress bars with smooth fill
- Loading spinners with gradient
- Success checkmark animation (draw path)
- Confetti on successful registration

---

## Responsive Breakpoints
- Mobile: < 640px (single column, hamburger menu)
- Tablet: 640px - 1024px (2 column grid)
- Desktop: > 1024px (3-4 column grid)

---

## Additional Features for Excellence

### Must-Have Features:
1. **Dark Mode Toggle** - Smooth transition between themes
2. **Search with Debounce** - Instant search results
3. **Infinite Scroll or Pagination** - Smooth data loading
4. **Toast Notifications** - Success/error feedback
5. **Loading States** - Skeleton screens, spinners
6. **Error Boundaries** - Graceful error handling
7. **Form Auto-save** - Save drafts in localStorage
8. **Keyboard Shortcuts** - Power user features
9. **Accessibility** - ARIA labels, keyboard navigation
10. **Performance Optimization** - Code splitting, lazy loading

### Nice-to-Have Features:
1. Export data to CSV/PDF
2. Email notifications (mock)
3. Activity timeline
4. User avatars with initials
5. Store logos/images
6. Rating comments
7. Sort by multiple columns
8. Advanced filters with chips
9. Bulk actions
10. Print-friendly views

---

## Code Quality Standards

### Backend
- Use TypeScript strict mode
- Implement proper error handling
- Add request/response DTOs
- Use class-validator for validation
- Implement logging
- Add API documentation (Swagger)
- Write clean, modular code
- Follow NestJS best practices
- Implement database transactions where needed
- Add proper indexes to database

### Frontend
- Use TypeScript strict mode
- Implement proper error boundaries
- Create reusable components
- Use custom hooks for logic
- Implement proper state management
- Add loading states everywhere
- Use proper TypeScript types
- Follow React best practices
- Optimize re-renders
- Implement code splitting

### Testing (Optional but Impressive)
- Unit tests for critical functions
- Integration tests for API endpoints
- E2E tests for user flows

---

## Deployment Considerations

### Backend
- Environment variables for configuration
- Database migrations
- CORS configuration
- Rate limiting
- Security headers
- Input sanitization

### Frontend
- Environment-based API URLs
- Build optimization
- Asset optimization
- SEO meta tags
- PWA manifest

---

## Project Structure

### Backend (NestJS)
```
src/
├── auth/
│   ├── dto/
│   ├── guards/
│   ├── strategies/
│   ├── decorators/
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
├── users/
│   ├── dto/
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── stores/
├── ratings/
├── dashboard/
├── prisma/
├── common/
│   ├── filters/
│   ├── interceptors/
│   └── pipes/
├── config/
└── main.ts
```

### Frontend (React)
```
src/
├── components/
│   ├── ui/ (shadcn components)
│   ├── layout/
│   ├── admin/
│   ├── user/
│   ├── store-owner/
│   └── common/
├── pages/
├── hooks/
├── contexts/
├── services/
├── utils/
├── types/
├── styles/
└── App.tsx
```

---

## Color Palette Reference

### Light Theme
```css
--primary: #3B82F6;
--primary-dark: #2563EB;
--secondary: #10B981;
--accent: #F59E0B;
--background: linear-gradient(135deg, #EFF6FF 0%, #F5F3FF 100%);
--surface: rgba(255, 255, 255, 0.8);
--text-primary: #1F2937;
--text-secondary: #6B7280;
--border: rgba(148, 163, 184, 0.2);
--success: #22C55E;
--error: #EF4444;
--warning: #EAB308;
```

### Dark Theme
```css
--primary: #60A5FA;
--primary-dark: #3B82F6;
--secondary: #34D399;
--accent: #FBBF24;
--background: linear-gradient(135deg, #0F172A 0%, #1E1B4B 100%);
--surface: rgba(30, 41, 59, 0.8);
--text-primary: #F9FAFB;
--text-secondary: #D1D5DB;
--border: rgba(71, 85, 105, 0.3);
--success: #4ADE80;
--error: #F87171;
--warning: #FCD34D;
```

---

## Final Instructions for AI

1. **Set up the complete project structure** for both backend and frontend
2. **Implement all functionality** as specified in the requirements document
3. **Create a stunning UI** using the design specifications provided
4. **Add all animations and micro-interactions** for a polished feel
5. **Implement proper error handling** and validation on both client and server
6. **Make it responsive** across all device sizes
7. **Add dark mode** with smooth transitions
8. **Include all the "wow" factors**:
   - Glass morphism effects
   - Gradient backgrounds
   - Smooth animations
   - Interactive charts
   - Real-time validation
   - Toast notifications
   - Loading states
   - Success animations
9. **Write clean, professional code** with proper comments
10. **Make it production-ready** with proper configuration

## Success Criteria
The final application should:
- ✅ Be fully functional with all features working
- ✅ Have a stunning, colorful UI that stands out
- ✅ Be smooth and responsive with excellent UX
- ✅ Have proper validation and error handling
- ✅ Be well-organized with clean code
- ✅ Include dark mode support
- ✅ Have professional polish with animations
- ✅ Be responsive on all devices
- ✅ Follow best practices for both frontend and backend
- ✅ Impress the internship reviewers!

## Deliverables
1. Complete backend code with all endpoints
2. Complete frontend code with all pages and components
3. Database schema and migrations
4. Environment configuration templates
5. README with setup instructions
6. Screenshots of the application (optional)

---

**BUILD THIS APPLICATION TO BE THE BEST INTERNSHIP PROJECT THEY'VE EVER SEEN! 🚀**
