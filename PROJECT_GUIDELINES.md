# Project Development Guidelines

## Core Principles

### 1. Code Quality Standards
- **Test-Driven Development (TDD)**: Write tests before implementation
- **Code Coverage**: Minimum 90% test coverage required
- **Code Review**: All code must pass peer review before merge
- **Documentation**: All public APIs and complex logic must be documented
- **Type Safety**: Use TypeScript for all JavaScript code

### 2. Architecture Guidelines
- **Component-Based Architecture**: Modular, reusable components
- **Separation of Concerns**: Clear separation between UI, business logic, and data
- **SOLID Principles**: Follow SOLID design principles
- **Clean Code**: Readable, maintainable, and self-documenting code
- **Performance First**: Optimize for Core Web Vitals and user experience

### 3. UI/UX Standards
- **Mobile-First Design**: Responsive design starting from mobile
- **Accessibility**: WCAG 2.1 AA compliance minimum
- **Modern Design System**: Consistent component library and design tokens
- **User-Centered Design**: Evidence-based design decisions
- **Performance Budget**: Maximum 3s load time, 1s Time to Interactive

### 4. Testing Strategy
- **Unit Tests**: Vitest for agents, hooks, and pure utilities
- **Integration Tests**: Render components with React Router context
- **Regression Snapshots**: Guard high-value UI slices from visual drift
- **Accessibility Tests**: Automated a11y testing in CI/CD (planned)

### 5. Deployment and DevOps
- **Continuous Integration**: Automated testing on every commit
- **Continuous Deployment**: Automated deployment to staging/production
- **Infrastructure as Code**: All infrastructure defined in code
- **Monitoring**: Real-time performance and error monitoring
- **Security**: Automated security scanning and vulnerability assessment

## Technology Stack

### Frontend
- **Framework**: React 18 rendered through Vite
- **Styling**: Utility classes (Tailwind) plus modular CSS
- **State Management**: Local agents + React Context hooks
- **Testing**: Vitest + Testing Library (unit, integration, regression)
- **Type Safety**: TypeScript with strict mode

### Backend (if needed)
- **Runtime**: Node.js with lightweight Express handlers or tRPC
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: External IdP (e.g., Auth0) via session agent contract
- **API**: REST or GraphQL with proper validation

### DevOps
- **Version Control**: Git with GitHub
- **CI/CD**: GitHub Actions
- **Hosting**: Vercel, Netlify, or Cloudflare Pages for static assets
- **Database**: Supabase or PlanetScale
- **Monitoring**: Vercel Analytics + Sentry

## Git Workflow

### Branch Strategy
- `main`: Production-ready code
- `develop`: Integration branch for features
- `feature/*`: Individual feature development
- `hotfix/*`: Critical production fixes

### Commit Convention
```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

Types: feat, fix, docs, style, refactor, test, chore

### Pull Request Process
1. Create feature branch from `develop`
2. Implement feature with tests
3. Ensure all checks pass (tests, linting, build)
4. Request review from team member
5. Merge to `develop` after approval
6. Deploy to staging for testing
7. Merge to `main` for production deployment

## File Structure

```
project-root/
├── .github/                 # GitHub Actions and templates
├── src/
│   ├── agents/            # Domain orchestration logic
│   ├── components/        # Reusable UI components
│   ├── hooks/             # Reusable stateful utilities
│   ├── pages/             # Route-driven views
│   ├── styles/            # Global CSS entrypoint
│   └── types/             # TypeScript type definitions
├── tests/
│   ├── unit/              # Unit tests
│   ├── integration/       # Integration tests
│   └── regression/        # Snapshot regression tests
├── docs/                  # Project documentation
├── public/               # Static assets
└── config/               # Configuration files
```

## Quality Gates

### Pre-commit Hooks
- Lint code (ESLint + Prettier)
- Type checking (TypeScript)
- Run affected tests
- Check commit message format

### CI/CD Pipeline
1. **Code Quality Check**
   - Linting and formatting
   - Type checking
   - Security scanning

2. **Testing**
   - Unit tests
   - Integration tests
   - Regression tests (on PR)

3. **Build and Deploy**
   - Build application
   - Deploy to staging (develop branch)
   - Deploy to production (main branch)

4. **Post-Deploy**
   - Smoke tests
   - Performance monitoring
   - Error tracking

## Performance Standards

### Core Web Vitals Targets
- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1

### Additional Metrics
- **First Contentful Paint**: < 1.8s
- **Time to Interactive**: < 3.5s
- **Total Blocking Time**: < 200ms

## Security Guidelines

### Data Protection
- Validate all user inputs
- Sanitize data before database operations
- Use HTTPS for all communications
- Implement proper session management

### Authentication & Authorization
- Use secure authentication methods
- Implement proper role-based access control
- Regular security audits and updates
- Follow OWASP security guidelines

## Monitoring and Analytics

### Error Tracking
- Real-time error monitoring with Sentry
- Performance monitoring and alerting
- User experience tracking

### Analytics
- Privacy-compliant user analytics
- Performance metrics collection
- A/B testing capabilities

## Documentation Requirements

### Code Documentation
- JSDoc comments for all public functions
- README files for each major component/module
- API documentation with examples
- Architecture decision records (ADRs)

### User Documentation
- User guides and tutorials
- FAQ and troubleshooting guides
- Change logs and release notes
