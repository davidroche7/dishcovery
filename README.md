# 🌍 Dishcovery

Discover and contribute to national dishes from around the world through an interactive world map.

## ✨ Features

- **Interactive World Map**: Explore 186+ countries with hover tooltips showing flags, population, capital, and dish counts
- **Surprise Me Button**: Discover random countries instantly - let fate guide your culinary journey! 🎲
- **Comprehensive Dish Database**: Browse 780+ traditional dishes organized by country and category
- **Categorized Dishes**: Explore dishes by type (Main Courses, Desserts, Drinks, Vegetarian)
- **Rich Country Pages**: Detailed country information with flags, statistics, and regional cuisine summaries
- **Community Driven**: Share recipes, photos, and cultural stories
- **Personal Passport**: Track countries you've explored and dishes you want to try (requires login)
- **Contribution System**: Submit your own dish discoveries to expand the global database (requires login)
- **Modern UI/UX**: Beautiful, responsive design with smooth animations and glassmorphism effects

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/daveroche7/dishcovery.git
   cd dishcovery
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:5173](http://localhost:5173)

## 🛠️ Technology Stack

- **Framework**: React 18 + Vite
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind utility classes + modular CSS
- **Maps**: React Simple Maps with D3 utilities
- **State & Data**: Local agents + React Query (for future API integration)
- **Animations**: Framer Motion
- **Validation**: Zod runtime schemas
- **Testing**: Vitest + Testing Library (unit, integration, regression)

## 🏗️ Project Structure

```
dishcovery/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── SurpriseMeButton.tsx  # Random country navigation
│   │   ├── SimpleMap.tsx         # Interactive world map
│   │   └── country/              # Country-specific components
│   ├── pages/               # React Router views
│   │   ├── HomePage.tsx          # Landing page with map
│   │   ├── CountryPage.tsx       # Country detail pages
│   │   ├── PassportPage.tsx      # User's culinary passport
│   │   └── auth/                 # Login/signup pages
│   ├── agents/              # Domain orchestration logic
│   │   ├── recipeDiscoveryAgent.ts  # Dish data management
│   │   └── session/              # Authentication logic
│   ├── data/                # Dish and country datasets
│   │   ├── dishes/               # Regional dish files
│   │   ├── countryInfo.ts        # Country metadata (186 countries)
│   │   ├── countryMetadata.ts    # Dynamic metadata generation
│   │   └── nationalDishes.ts     # Main dish export
│   ├── hooks/               # Reusable stateful utilities
│   ├── styles/              # Global styling entrypoint
│   └── types/               # Ambient type declarations
├── public/                  # Static assets (flags, images)
├── docs/                    # Architecture, testing, and security guides
└── tests/                   # Unit, integration, and regression suites
```

## 🧪 Testing

Run the test suite:

```bash
npm test
```

## 📦 Building

Create a production build:

```bash
npm run build
```

## 🚢 Deployment

This application can be deployed to multiple platforms. See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for detailed instructions for:
- Vercel (recommended)
- Netlify
- GitHub Pages
- Custom servers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Maps powered by [React Simple Maps](https://www.react-simple-maps.io/)
- Icons by [Heroicons](https://heroicons.com/)
- Built with ❤️ using React, TypeScript, and Vite

---

**Happy cooking! 🍳**
