# Dishcovery Enhancement Implementation Plan

## Overview
This document outlines the architecture, component structure, and phased implementation plan for the new Dishcovery features.

## Current State Analysis

### Existing Architecture
- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + custom CSS
- **Routing**: React Router v6
- **State Management**: React hooks + session context
- **Map**: react-simple-maps with D3 projections
- **Animation**: Framer Motion

### Existing Features
✅ Interactive world map with hover tooltips
✅ Country selection with card overlay
✅ "Surprise Me" random country selection
✅ Basic country pages with dish listings
✅ Filter system (Main, Dessert, Drink, Vegetarian)
✅ Session management infrastructure
✅ Passport concept (partially implemented)

---

## New Requirements & Features

### 1. Enhanced Map Hover Tooltips
**Current**: Shows flag, country name, and cuisine summary
**New Requirements**:
- Add country flag (✅ already present)
- Add population (✅ already in metadata)
- Add number of dishes listed

**Status**: Partially implemented, needs dish count in tooltip

### 2. Redesigned Country Page
**Current**: Simple list of dishes with basic filters
**New Requirements**:
- Header section with:
  - Country outline/shape (vector SVG)
  - Country name
  - Flag
  - Population
- Dishes organized by clear categories:
  - Mains
  - Puddings (Desserts)
  - Drinks
  - Vegetarian
- Modern, responsive design

### 3. Authentication System
**Current**: Session context exists but no real auth
**New Requirements**:
- Basic email/password auth (no OAuth initially)
- Login/Signup pages (✅ already scaffolded)
- Protected routes
- User session persistence

### 4. Passport Feature (Enhanced)
**Current**: Basic visited countries tracking
**New Requirements**:
- Logged-in users can add dishes to personal "passport"
- Track dishes they've tried (not just countries)
- Visual passport page showing collection
- Quick actions to add/remove from country page

### 5. Dish Contribution
**New Feature**:
- Logged-in users can contribute new dishes
- Form with validation
- Moderation queue (admin approval)
- Link to country metadata

### 6. Content Management
**New Requirement**:
- Flexible data layer for adding countries/dishes
- Options:
  a. JSON/TypeScript files with build-time validation
  b. Headless CMS (Contentful, Sanity, Strapi)
  c. Custom admin panel with API

---

## Proposed Architecture

### Data Layer Architecture

#### Recommended Approach: Hybrid Model
```
Phase 1 (MVP): Enhanced JSON + TypeScript validation
├── Static data in JSON files
├── TypeScript schemas with Zod validation
├── Build-time type safety
└── Easy to version control

Phase 2 (Future): Headless CMS integration
├── Sanity.io or Contentful
├── Real-time updates
├── Admin UI for non-technical users
└── API-driven content delivery
```

### File Structure (Enhanced)

```
src/
├── components/
│   ├── map/
│   │   ├── WorldMap.tsx (enhanced)
│   │   ├── MapTooltip.tsx (extracted)
│   │   └── CountryCard.tsx (extracted)
│   ├── country/
│   │   ├── CountryHeader.tsx (NEW)
│   │   ├── CountryOutline.tsx (NEW)
│   │   ├── DishCard.tsx (NEW)
│   │   └── DishCategory.tsx (NEW)
│   ├── passport/
│   │   ├── PassportGrid.tsx (NEW)
│   │   ├── PassportDishCard.tsx (NEW)
│   │   └── AddToPassportButton.tsx (NEW)
│   ├── auth/
│   │   ├── LoginForm.tsx (ENHANCE)
│   │   ├── SignupForm.tsx (ENHANCE)
│   │   └── ProtectedRoute.tsx (NEW)
│   └── contribution/
│       ├── DishContributionForm.tsx (NEW)
│       └── ContributionSuccess.tsx (NEW)
├── data/
│   ├── countries/ (NEW - organized by country)
│   │   ├── IT.json
│   │   ├── IN.json
│   │   └── ...
│   ├── schemas/
│   │   ├── dishSchema.ts (NEW)
│   │   ├── countrySchema.ts (NEW)
│   │   └── validators.ts (NEW)
│   └── index.ts (aggregator)
├── services/
│   ├── auth/
│   │   ├── authService.ts (NEW)
│   │   ├── authContext.tsx (NEW)
│   │   └── authTypes.ts (NEW)
│   ├── api/
│   │   ├── dishApi.ts (NEW)
│   │   ├── userApi.ts (NEW)
│   │   └── contributionApi.ts (NEW)
│   └── storage/
│       ├── localStorage.ts (ENHANCE)
│       └── sessionStorage.ts (ENHANCE)
├── hooks/
│   ├── useAuth.ts (NEW)
│   ├── usePassport.ts (NEW)
│   └── useDishContribution.ts (NEW)
└── pages/
    ├── CountryPage.tsx (REDESIGN)
    ├── PassportPage.tsx (ENHANCE)
    ├── ContributePage.tsx (NEW)
    └── admin/
        └── ModerationPage.tsx (FUTURE)
```

---

## Implementation Phases

### Phase 1: Enhanced Map & Tooltip (Week 1)
**Priority**: HIGH
**Effort**: Small

#### Tasks:
1. ✅ Extract MapTooltip into separate component
2. ✅ Add dish count to tooltip
3. ✅ Improve tooltip styling
4. ✅ Add smooth animations
5. ✅ Test accessibility

#### Files to modify:
- `src/components/WorldMap.tsx`
- `src/components/map/MapTooltip.tsx` (NEW)
- `src/components/WorldMap.css`

#### Acceptance Criteria:
- [ ] Tooltip shows flag, name, population, and dish count
- [ ] Smooth fade-in/out animations
- [ ] Keyboard accessible
- [ ] Responsive positioning

---

### Phase 2: Country Page Redesign (Week 1-2)
**Priority**: HIGH
**Effort**: Medium

#### Tasks:
1. ✅ Create CountryHeader component with outline/shape
2. ✅ Implement dish categorization logic
3. ✅ Create DishCategory sections
4. ✅ Redesign DishCard component
5. ✅ Add responsive grid layout
6. ✅ Update styles for modern look

#### Files to create/modify:
- `src/components/country/CountryHeader.tsx` (NEW)
- `src/components/country/CountryOutline.tsx` (NEW)
- `src/components/country/DishCategory.tsx` (NEW)
- `src/components/country/DishCard.tsx` (NEW)
- `src/pages/CountryPage.tsx` (REDESIGN)
- `src/data/countryOutlines.ts` (NEW - SVG paths)

#### Acceptance Criteria:
- [ ] Header shows country outline, flag, name, population
- [ ] Dishes grouped by: Mains, Puddings, Drinks, Vegetarian
- [ ] Clean card design with spacing
- [ ] Responsive on mobile/tablet/desktop
- [ ] Empty states for categories with no dishes

---

### Phase 3: Authentication System (Week 2)
**Priority**: HIGH
**Effort**: Medium

#### Tasks:
1. ✅ Create authentication service with local storage
2. ✅ Implement JWT-like token simulation
3. ✅ Build LoginForm with validation
4. ✅ Build SignupForm with validation
5. ✅ Create ProtectedRoute component
6. ✅ Add auth context provider
7. ✅ Connect login/signup pages
8. ✅ Add logout functionality

#### Tech Decisions:
- **Storage**: LocalStorage for MVP (migrate to httpOnly cookies later)
- **Validation**: Zod schemas
- **Password**: Client-side hashing with Web Crypto API (bcrypt on server later)
- **Token**: JWT-like structure (move to server-side JWT later)

#### Files to create/modify:
- `src/services/auth/authService.ts` (NEW)
- `src/services/auth/authContext.tsx` (NEW)
- `src/services/auth/authTypes.ts` (NEW)
- `src/components/auth/LoginForm.tsx` (ENHANCE)
- `src/components/auth/SignupForm.tsx` (ENHANCE)
- `src/components/auth/ProtectedRoute.tsx` (NEW)
- `src/pages/auth/LoginPage.tsx` (ENHANCE)
- `src/pages/auth/SignupPage.tsx` (ENHANCE)

#### Acceptance Criteria:
- [ ] Users can sign up with email/password
- [ ] Users can log in
- [ ] Sessions persist across page refreshes
- [ ] Protected routes redirect to login
- [ ] Form validation with helpful errors
- [ ] Logout functionality

---

### Phase 4: Enhanced Passport Feature (Week 3)
**Priority**: MEDIUM
**Effort**: Medium

#### Tasks:
1. ✅ Create passport data structure
2. ✅ Build "Add to Passport" button component
3. ✅ Implement dish tracking (not just countries)
4. ✅ Create PassportPage with grid layout
5. ✅ Add filter/search in passport
6. ✅ Show stats (countries visited, dishes tried)

#### Data Structure:
```typescript
interface PassportEntry {
  id: string;
  dishId: string;
  dishTitle: string;
  countryCode: string;
  countryName: string;
  dateAdded: string;
  notes?: string; // User can add personal notes
  rating?: number; // Optional 1-5 stars
}
```

#### Files to create/modify:
- `src/hooks/usePassport.ts` (NEW)
- `src/components/passport/AddToPassportButton.tsx` (NEW)
- `src/components/passport/PassportGrid.tsx` (NEW)
- `src/components/passport/PassportDishCard.tsx` (NEW)
- `src/components/passport/PassportStats.tsx` (NEW)
- `src/pages/PassportPage.tsx` (ENHANCE)

#### Acceptance Criteria:
- [ ] Users can add dishes to passport from country page
- [ ] Passport page shows grid of tried dishes
- [ ] Shows stats (X countries, Y dishes)
- [ ] Can remove dishes from passport
- [ ] Can add personal notes/ratings
- [ ] Filter by country or category

---

### Phase 5: Dish Contribution (Week 3-4)
**Priority**: MEDIUM
**Effort**: Medium

#### Tasks:
1. ✅ Create contribution form with validation
2. ✅ Build moderation queue system
3. ✅ Add admin review interface (basic)
4. ✅ Implement contribution submission
5. ✅ Add success/error feedback

#### Form Fields:
- Country (dropdown)
- Dish name
- Category (Main/Dessert/Drink/Vegetarian)
- Description
- Recipe URL (optional)
- Source URLs (optional, multiple)
- User's name/email (pre-filled if logged in)

#### Files to create:
- `src/components/contribution/DishContributionForm.tsx` (NEW)
- `src/components/contribution/CategorySelect.tsx` (NEW)
- `src/components/contribution/SourceInput.tsx` (NEW)
- `src/pages/ContributePage.tsx` (NEW)
- `src/services/api/contributionApi.ts` (NEW)

#### Acceptance Criteria:
- [ ] Only logged-in users can contribute
- [ ] Form validates all required fields
- [ ] Submissions go to moderation queue
- [ ] User receives confirmation
- [ ] Admin can approve/reject (basic interface)

---

### Phase 6: Data Management Layer (Week 4)
**Priority**: MEDIUM
**Effort**: Large

#### Approach 1: Enhanced JSON Structure (Recommended for MVP)

**Pros**:
- No external dependencies
- Type-safe with Zod validation
- Version controlled in Git
- Fast build-time validation
- Free

**Cons**:
- Manual editing required
- No real-time updates
- Not user-friendly for non-developers

**Implementation**:
```typescript
// src/data/schemas/dishSchema.ts
import { z } from 'zod';

export const dishSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1),
  summary: z.string().min(10),
  category: z.enum(['main', 'dessert', 'drink', 'vegetarian']),
  history: z.string().optional(),
  recipeUrl: z.string().url().optional(),
  sources: z.array(z.string().url()).optional(),
  signals: z.array(z.string()).optional(),
  countryCode: z.string().length(2),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  contributor: z.object({
    name: z.string(),
    email: z.string().email()
  }).optional()
});

export type Dish = z.infer<typeof dishSchema>;
```

**File Structure**:
```
src/data/countries/
├── IT.json (validated)
├── IN.json
├── JP.json
└── ...

src/scripts/
├── validateData.ts (CI/CD check)
└── addDish.ts (CLI tool for admins)
```

#### Approach 2: Headless CMS (Future Enhancement)

**Recommended**: Sanity.io

**Pros**:
- Real-time updates
- User-friendly admin UI
- Rich text editors
- Image hosting
- API-driven
- Free tier available

**Cons**:
- External dependency
- Learning curve
- Migration effort

**Migration Path**:
1. Export JSON to Sanity schema
2. Update API layer to fetch from Sanity
3. Keep JSON as fallback/backup
4. Gradual rollout

---

## Component Specifications

### MapTooltip Component
```tsx
interface MapTooltipProps {
  countryCode: string;
  position: { x: number; y: number };
  dishCount: number;
}

export const MapTooltip: React.FC<MapTooltipProps> = ({
  countryCode,
  position,
  dishCount
}) => {
  const metadata = getCountryMetadata(countryCode);

  return (
    <motion.div
      className="map-tooltip"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      style={{ left: position.x, top: position.y }}
    >
      <img src={metadata.flag.svgPath} alt={metadata.flag.alt} />
      <div>
        <h3>{metadata.name}</h3>
        <p>{metadata.populationMillions}M people</p>
        <p>{dishCount} dishes</p>
      </div>
    </motion.div>
  );
};
```

### CountryHeader Component
```tsx
interface CountryHeaderProps {
  countryCode: string;
  onTogglePassport?: () => void;
  isInPassport?: boolean;
}

export const CountryHeader: React.FC<CountryHeaderProps> = ({
  countryCode,
  onTogglePassport,
  isInPassport
}) => {
  const metadata = getCountryMetadata(countryCode);
  const outline = getCountryOutline(countryCode);

  return (
    <header className="country-header">
      <div className="country-header__outline">
        <CountryOutline path={outline} />
      </div>
      <div className="country-header__info">
        <img src={metadata.flag.svgPath} alt={metadata.flag.alt} />
        <h1>{metadata.name}</h1>
        <p>{metadata.capital} · {metadata.populationMillions}M people</p>
      </div>
      {onTogglePassport && (
        <button onClick={onTogglePassport}>
          {isInPassport ? '✓ In Passport' : 'Add to Passport'}
        </button>
      )}
    </header>
  );
};
```

### DishCategory Component
```tsx
interface DishCategoryProps {
  title: string;
  dishes: Dish[];
  emptyMessage?: string;
}

export const DishCategory: React.FC<DishCategoryProps> = ({
  title,
  dishes,
  emptyMessage = 'No dishes in this category yet.'
}) => {
  if (dishes.length === 0) {
    return (
      <section className="dish-category dish-category--empty">
        <h2>{title}</h2>
        <p>{emptyMessage}</p>
      </section>
    );
  }

  return (
    <section className="dish-category">
      <h2>{title}</h2>
      <div className="dish-category__grid">
        {dishes.map(dish => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </div>
    </section>
  );
};
```

---

## API Design (Future Backend)

### Endpoints

```
Authentication:
POST   /api/auth/signup
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/me

Dishes:
GET    /api/dishes
GET    /api/dishes/:id
GET    /api/countries/:code/dishes
POST   /api/dishes (auth required, contribution)

Passport:
GET    /api/passport (auth required)
POST   /api/passport/dishes/:dishId (auth required)
DELETE /api/passport/dishes/:dishId (auth required)

Contributions:
GET    /api/contributions (admin only)
POST   /api/contributions
PUT    /api/contributions/:id/approve (admin only)
PUT    /api/contributions/:id/reject (admin only)
```

---

## Testing Strategy

### Unit Tests
- Data validation (Zod schemas)
- Utility functions
- Custom hooks

### Integration Tests
- Authentication flow
- Passport add/remove
- Dish contribution submission

### E2E Tests (Vitest + Testing Library)
- User signup → login → explore → add to passport
- User contribution flow
- Map interactions

---

## Performance Considerations

### Optimization Strategies
1. **Code splitting**: Lazy load route components
2. **Image optimization**: Use WebP format for flags
3. **Data caching**: React Query for API calls
4. **Virtual scrolling**: For long dish lists
5. **Debouncing**: Search and filter inputs
6. **Memoization**: Expensive computations (dish filtering)

### Lighthouse Goals
- Performance: >90
- Accessibility: 100
- Best Practices: 100
- SEO: >90

---

## Security Considerations

### Client-Side (Current Phase)
- Input validation with Zod
- XSS prevention (React's built-in escaping)
- CSRF tokens (when backend added)
- Secure password requirements

### Future (Backend Phase)
- HTTPS only
- HTTP-only cookies for tokens
- Rate limiting
- SQL injection prevention (parameterized queries)
- Password hashing (bcrypt)
- JWT with refresh tokens

---

## Deployment Strategy

### Current (Static)
- Netlify/Vercel for hosting
- GitHub Actions for CI/CD
- Environment variables for API keys

### Future (Full-Stack)
- Backend: Railway/Render/Fly.io
- Database: PostgreSQL (Supabase)
- CDN: Cloudflare
- Monitoring: Sentry

---

## Timeline Summary

| Phase | Feature | Timeline | Priority |
|-------|---------|----------|----------|
| 1 | Enhanced Map Tooltip | 2-3 days | HIGH |
| 2 | Country Page Redesign | 4-5 days | HIGH |
| 3 | Authentication | 5-7 days | HIGH |
| 4 | Enhanced Passport | 5-7 days | MEDIUM |
| 5 | Dish Contribution | 5-7 days | MEDIUM |
| 6 | Data Management | 7-10 days | MEDIUM |

**Total Estimated Time**: 4-6 weeks for full implementation

---

## Next Steps

1. **Review this plan** - Approve architecture decisions
2. **Phase 1 Start** - Begin with enhanced tooltips
3. **Daily standups** - Track progress and blockers
4. **Incremental deployment** - Deploy after each phase
5. **User feedback** - Gather feedback early and often

---

## Questions to Resolve

1. **Auth approach**: Are you planning to add a backend soon, or stay client-side for now?
2. **CMS preference**: JSON files or headless CMS for MVP?
3. **Design system**: Do you have a specific design aesthetic in mind?
4. **Moderation**: Who will approve dish contributions initially?
5. **Analytics**: Do you want usage tracking (Google Analytics, Plausible, etc.)?

---

*Document created: 2025-10-15*
*Last updated: 2025-10-15*
