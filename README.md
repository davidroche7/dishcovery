# 🌍 Dishcovery

Discover and contribute to national dishes from around the world through an interactive world map.

## ✨ Features

- **Interactive World Map**: Click on any country to explore its culinary traditions
- **Dish Discovery**: Browse thousands of traditional dishes organized by country
- **Community Driven**: Share recipes, photos, and cultural stories
- **Personal Collections**: Save dishes you want to try and track what you've eaten
- **Modern UI/UX**: Beautiful, responsive design with smooth animations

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
│   ├── pages/               # React Router views
│   ├── agents/              # Domain orchestration logic
│   ├── hooks/               # Reusable stateful utilities
│   ├── data/                # Generated dish datasets
│   ├── styles/              # Global styling entrypoint
│   └── types/               # Ambient type declarations
├── public/                  # Static assets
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

The application is configured for deployment on Vercel with automatic CI/CD through GitHub Actions.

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
