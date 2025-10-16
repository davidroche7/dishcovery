# Dishcovery - Project Summary

## Overview
Dishcovery is an agent-assisted recipe discovery platform that allows users to explore global cuisines through an interactive world map, track their culinary journey with a digital passport, and contribute their own dish discoveries.

## Completed Features

### Latest Updates (Current Release) 🆕
- **Comprehensive World Database** (186 countries, 780+ dishes)
  - All regional dish files populated (Africa, Americas, Asia, Europe, Oceania)
  - Dynamic metadata generation from dish data (single source of truth)
  - Removed duplicate dishes from country pages
  - Sustainable architecture that scales automatically

- **"Surprise Me" Feature** (`SurpriseMeButton.tsx`)
  - Random country selection from all 186 countries
  - Instant navigation to country pages
  - Beautiful gradient button design with dice emoji 🎲
  - No login required - accessible to all users
  - Integrated into HomePage prominently

- **Data Architecture Refactor**
  - Regional organization: `src/data/dishes/[region].ts`
  - Minimal supplemental data: `countryInfo.ts` (186 countries)
  - Dynamic generation: `countryMetadata.ts` auto-generates from dishes
  - 90% reduction in metadata maintenance code
  - Cannot get out of sync (dish data is authoritative)

### Phase 1: Enhanced World Map ✅
- **Interactive Map Component** (`SimpleMap.tsx`)
  - Uses react-simple-maps with world-atlas data
  - Hover tooltips showing country name, flag, population, capital, and dish count
  - Click navigation to country detail pages
  - Clean styling with no white borders on focus
  - Smooth hover effects with color transitions

### Phase 2: Country Page Redesign ✅
- **Enhanced Country Pages** (`CountryPage.tsx`)
  - Beautiful country header with flag, stats, and cuisine summary
  - Categorized dishes (Main Courses, Desserts, Drinks, Vegetarian)
  - "Add to Passport" button for authenticated users
  - Responsive design with smooth animations
  - Integration with metadata system

### Phase 3: Authentication System ✅
- **Session Management** (`sessionAgent.ts`, `sessionContext.tsx`)
  - SHA-256 password hashing for security
  - LocalStorage-based persistence
  - Registration and login flows
  - Session state management with React Context

- **UI Components**
  - Login page (`LoginPage.tsx`)
  - Signup page (`SignupPage.tsx`)
  - Protected routes (`ProtectedRoute.tsx`)
  - User menu in navigation with avatar
  - Logout functionality

- **Account Page** (`AccountPage.tsx`)
  - User profile display
  - Statistics (countries visited, join date)
  - Journey tracking

### Phase 4: Enhanced Passport ✅
- **Interactive Passport Page** (`PassportPage.tsx`)
  - Visual world map highlighting visited countries in teal
  - Statistics: countries explored count and world coverage percentage
  - Sorted list of visited countries with flags
  - Quick actions: view dishes or remove from passport
  - Hover effects on map countries
  - Empty state with helpful CTA

- **Country Visit Tracking**
  - Toggle countries as visited from country pages
  - Real-time map updates
  - Persistent storage via localStorage

### Phase 5: Dish Contribution ✅
- **Contribution Form** (`ContributePage.tsx`)
  - Comprehensive form fields:
    - Dish name and country selection
    - Category (main, dessert, drink, appetizer, snack)
    - Description and ingredients
    - Dietary tags (vegetarian, vegan, gluten-free, dairy-free, spicy)
  - Client-side validation
  - Success feedback

- **Contributions Tracking** (`ContributionsPage.tsx`)
  - View all user submissions
  - Status badges (pending/approved/rejected)
  - Submission dates and details
  - Empty state with CTA

## Technical Architecture

### Frontend Stack
- **React 18** with TypeScript
- **React Router** for navigation
- **Vite** for build tooling
- **react-simple-maps** for map visualization
- **Zod** for validation
- **i18n-iso-countries** for country data

### State Management
- React Context for authentication
- LocalStorage for persistence
- useState/useEffect for component state

### Data Structure
```typescript
// User Session
{
  username: string;
  email: string;
  createdAt: string;
  visitedCountries: string[]; // ISO2 codes
}

// Dish Contribution
{
  id: string;
  title: string;
  countryIso: string;
  description: string;
  ingredients: string;
  category: string;
  dietaryTags: string[];
  contributorUsername: string;
  createdAt: string;
  status: "pending" | "approved" | "rejected";
}
```

### Latest Key Files
```
src/
├── components/
│   └── SurpriseMeButton.tsx       # Random country navigation 🎲
├── data/
│   ├── dishes/
│   │   ├── africa.ts              # ~54 African countries
│   │   ├── americas.ts            # ~44 American countries
│   │   ├── asia.ts                # ~48 Asian countries
│   │   ├── europe.ts              # ~44 European countries
│   │   ├── oceania.ts             # ~14 Oceanian countries
│   │   └── index.ts               # Central export
│   ├── countryInfo.ts             # Minimal country data (186 countries)
│   ├── countryMetadata.ts         # Dynamic metadata generation
│   └── nationalDishes.ts          # Main dishes export (refactored)
├── agents/
│   ├── session/
│   │   ├── sessionAgent.ts        # Auth logic & password hashing
│   │   ├── sessionContext.tsx     # React context provider
│   │   └── storage.ts             # LocalStorage utilities
│   ├── recipeDiscoveryAgent.ts    # Dish data management
│   └── data/
│       └── countries.ts           # Country recipes data
├── components/
│   ├── SimpleMap.tsx              # Interactive world map
│   ├── GlobalNav.tsx              # Navigation with user menu
│   ├── ProtectedRoute.tsx         # Route guard component
│   └── country/
│       ├── CountryHeader.tsx      # Country page header
│       ├── DishCard.tsx           # Dish display component
│       └── DishCategory.tsx       # Category sections
├── pages/
│   ├── HomePage.tsx               # Landing page with map
│   ├── CountryPage.tsx            # Country detail pages
│   ├── PassportPage.tsx           # User's culinary passport
│   ├── AccountPage.tsx            # User profile
│   ├── ContributePage.tsx         # Dish submission form
│   ├── ContributionsPage.tsx      # Track submissions
│   └── auth/
│       ├── LoginPage.tsx          # Login form
│       └── SignupPage.tsx         # Registration form
└── data/
    ├── countryMetadata.ts         # Country info (flags, capitals, etc)
    └── nationalDishes.ts          # Dish database
```

## User Flows

### 1. Explore Countries
1. Visit homepage with interactive world map
2. Hover over countries to see tooltips
3. Click country to view dishes
4. Browse categorized dishes

### 2. Create Account & Track Journey
1. Click "Log in" → "Create account"
2. Fill registration form
3. Explore countries and click "Add to Passport"
4. View passport to see highlighted map and visited list

### 3. Contribute Dishes
1. Log in to account
2. Click avatar → "Contribute Dish"
3. Fill out dish details form
4. Submit for review
5. Track submissions in "My Contributions"

## Security Features
- Password hashing with SHA-256
- Secure random salt generation
- No passwords stored in plain text
- Protected routes requiring authentication
- Session validation on protected pages

## Design System
- **Color Palette**:
  - Background: Dark teal (#0a1f1c, #061213)
  - Primary: Teal (#6fedd8, #5ed5b8)
  - Accents: Light teal (#9fe8da), Orange (#ffb88a)
  - Text: Off-white (rgba(238, 247, 244, 0.96))

- **Typography**:
  - Headers: Playfair Display (serif)
  - Body: Inter (sans-serif)

- **UI Patterns**:
  - Glassmorphism cards with backdrop blur
  - Smooth transitions and hover effects
  - Rounded corners (8px-16px)
  - Semi-transparent overlays

## Future Enhancements

### Phase 6: Content Management System (Priority)

**Context**: Currently all dish and country data is stored in TypeScript files (`countryMetadata.ts` and `nationalDishes.ts`). While these files are safe to edit directly following the structure, a dedicated admin interface would streamline ongoing content management.

**Goal**: Build an admin dashboard for managing countries and dishes without direct code editing.

**Proposed Features**:

1. **Admin Dashboard Page** (`/admin` - protected route)
   - Overview statistics (total countries, total dishes, coverage %)
   - Quick actions: Add Country, Add Dish, View All
   - Search and filter functionality

2. **Country Management**
   - List view of all countries with edit/delete actions
   - Add/Edit Country form with fields:
     - Country name and ISO2 code
     - Capital city and population
     - Cuisine summary (80-120 char counter)
     - Flag emoji
   - Validation to ensure required fields
   - Preview before saving

3. **Dish Management**
   - List view filterable by country/category/dietary tags
   - Add/Edit Dish form with fields:
     - Dish title and country selection
     - Category dropdown (main, dessert, drink, etc.)
     - Description and history text areas
     - Recipe URL input
     - Multi-select dietary tags
     - Source URLs (dynamic list)
   - Image upload capability (future)
   - Preview card before saving

4. **Data Persistence Strategy**
   - **Short-term**: LocalStorage-based (consistent with current architecture)
   - **Long-term**: Backend API integration when ready
   - Export to TypeScript files option for production builds

5. **Content Approval Workflow**
   - Admin can review user-submitted dishes from Contributions page
   - Approve/reject/edit submitted dishes
   - Merge approved dishes into main dataset
   - Notify contributors of status changes

**Technical Approach**:
- Reuse existing `ContributePage` form patterns
- Create `AdminPage.tsx` with protected route (admin role check)
- Store data in separate localStorage key: `dishcovery_admin_data`
- Provide "Export to TypeScript" function to generate code files
- Use existing type definitions (CountryMetadata, RecipeSuggestion)

**Benefits**:
- No risk of TypeScript syntax errors
- Non-technical users can manage content
- Faster content updates without rebuilds
- Better workflow for reviewing user contributions
- Foundation for future backend integration

**Implementation Priority**: After completing 193-country dataset

---

### Phase 7: Additional Enhancements

**Backend Integration**
- Replace localStorage with REST API
- Database for users and contributions
- Real-time synchronization
- User authentication via JWT

**Social Features**
- Share passport with friends
- Follow other food explorers
- Like and comment on dishes
- Community challenges

**Advanced Discovery**
- AI-powered dish recommendations
- Dietary preference filtering
- Ingredient-based search
- ✅ **"Surprise me" random country feature** - COMPLETED!

**Gamification**
- Achievements for visiting regions
- Culinary challenges (e.g., "Taste 5 Asian desserts")
- Leaderboards (most countries visited)
- Badges and milestone celebrations

**Enhanced Contributions**
- Photo uploads for dishes
- Step-by-step recipe instructions
- Video recipe links
- Public/private contribution toggle
- Community ratings and reviews

**Map Improvements**
- Zoom and pan functionality
- Region clustering
- Heatmap of popular destinations
- 3D globe view option
- Filter map by dietary preferences

## Getting Started

### Development
```bash
npm install
npm run dev
```

### Build
```bash
npm run build
```

### Test User Flow
1. Visit `http://localhost:5173/`
2. Create account at `/auth/signup`
3. Explore map and add countries to passport
4. Contribute a dish at `/contribute`
5. View your journey at `/passport`

## Notes
- All user data currently stored in localStorage
- Map uses world-atlas TopoJSON data from CDN
- Country ISO codes use ISO 3166-1 alpha-2 standard
- Dish contributions pending backend implementation

---

Built with ❤️ for food explorers worldwide
