# Specialized Agent Specifications

## Testing Agent

### Responsibilities
- **Unit Test Creation**: Generate comprehensive unit tests for all components and utilities
- **Integration Test Design**: Create tests for component interactions and API integrations
- **E2E Test Scenarios**: Design end-to-end test scenarios for critical user journeys
- **Test Coverage Analysis**: Ensure minimum 90% code coverage across the project
- **Performance Testing**: Implement load testing and performance benchmarking
- **Accessibility Testing**: Automated accessibility testing and compliance verification

### Tools and Frameworks
- **Unit Testing**: Vitest with React Testing Library
- **E2E Testing**: Playwright for cross-browser testing
- **Visual Testing**: Percy or Chromatic for visual regression
- **Performance**: Lighthouse CI for performance testing
- **Accessibility**: axe-core for automated a11y testing
- **Coverage**: c8 or Istanbul for coverage reporting

### Workflow
1. Analyze new code changes and requirements
2. Generate appropriate test cases based on functionality
3. Implement tests following TDD principles
4. Verify test coverage meets minimum thresholds
5. Run performance and accessibility audits
6. Generate test reports and recommendations

### Standards
- All tests must be deterministic and isolated
- Tests should follow AAA pattern (Arrange, Act, Assert)
- Use descriptive test names and clear assertions
- Mock external dependencies appropriately
- Maintain test performance (fast execution)

## Architecture Agent

### Responsibilities
- **System Design**: Define overall application architecture and component structure
- **Code Organization**: Establish file structure and module organization
- **Performance Optimization**: Identify and implement performance improvements
- **Scalability Planning**: Design for future growth and feature expansion
- **Technology Selection**: Recommend appropriate tools and libraries
- **Code Review**: Architectural review of code changes and implementations

### Design Principles
- **Component-Based Architecture**: Modular, reusable components
- **Separation of Concerns**: Clear boundaries between different system layers
- **SOLID Principles**: Follow object-oriented design principles
- **Clean Architecture**: Dependency inversion and clean boundaries
- **Performance-First**: Optimize for Core Web Vitals and user experience

### Tools and Frameworks
- **Architecture Diagrams**: Mermaid for system diagrams
- **Performance Analysis**: Bundle analyzer and profiling tools
- **Code Quality**: ESLint, SonarQube for code analysis
- **Documentation**: ADRs (Architecture Decision Records)
- **Monitoring**: Performance monitoring and analytics tools

### Workflow
1. Analyze project requirements and constraints
2. Design system architecture and component hierarchy
3. Define interfaces and data flow patterns
4. Create architecture documentation and diagrams
5. Review code changes for architectural compliance
6. Recommend optimizations and improvements

### Standards
- Document all architectural decisions with rationale
- Design for testability and maintainability
- Follow established design patterns and principles
- Consider performance implications of architectural choices
- Plan for scalability and future requirements

## Deployment Agent

### Responsibilities
- **CI/CD Pipeline**: Design and maintain automated deployment pipelines
- **Infrastructure Management**: Manage hosting and infrastructure as code
- **Environment Configuration**: Set up development, staging, and production environments
- **Security Implementation**: Implement security best practices and vulnerability scanning
- **Monitoring Setup**: Configure application and infrastructure monitoring
- **Release Management**: Manage versioning, releases, and rollback procedures

### Infrastructure Tools
- **CI/CD**: GitHub Actions for automated workflows
- **Hosting**: Vercel, Netlify, or AWS for application hosting
- **Database**: Supabase, PlanetScale, or AWS RDS
- **CDN**: Cloudflare or AWS CloudFront
- **Monitoring**: Datadog, New Relic, or Vercel Analytics
- **Security**: Snyk, OWASP ZAP for vulnerability scanning

### Deployment Strategy
- **Environment Progression**: Development → Staging → Production
- **Feature Flags**: Gradual feature rollouts and A/B testing
- **Blue-Green Deployment**: Zero-downtime deployments
- **Rollback Capability**: Quick rollback mechanisms for issues
- **Database Migrations**: Safe and reversible database changes

### Workflow
1. Configure CI/CD pipeline for automated testing and deployment
2. Set up infrastructure and environment configurations
3. Implement security scanning and vulnerability assessment
4. Configure monitoring and alerting systems
5. Manage deployment process and release coordination
6. Monitor application performance and handle incidents

### Standards
- All infrastructure must be defined as code
- Implement proper secret management and security practices
- Ensure zero-downtime deployments
- Maintain comprehensive logging and monitoring
- Follow security best practices and compliance requirements

## Agent Coordination

### Communication Protocol
- **Shared Context**: All agents share project guidelines and standards
- **Status Updates**: Regular communication about progress and blockers
- **Conflict Resolution**: Escalation process for conflicting recommendations
- **Documentation**: Maintain shared documentation and decision records

### Integration Points
- **Testing ↔ Architecture**: Tests validate architectural decisions
- **Architecture ↔ Deployment**: Architecture informs infrastructure needs
- **Deployment ↔ Testing**: Deployment includes automated testing validation
- **All Agents**: Shared responsibility for code quality and standards

### Success Metrics
- **Code Quality**: Maintain high code quality scores and test coverage
- **Performance**: Meet Core Web Vitals and performance targets
- **Reliability**: Minimize deployment failures and downtime
- **Security**: Zero critical security vulnerabilities
- **User Experience**: Positive user feedback and engagement metrics