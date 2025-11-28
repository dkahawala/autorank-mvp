# AutoRank - AI Visibility for E-commerce

A visual prototype showcasing AutoRank, an AEO (Answer Engine Optimization) product for e-commerce brands to track and improve their visibility in AI recommendations.

## About AutoRank

AutoRank helps e-commerce brands understand and improve how their products appear in AI-powered search engines like ChatGPT, Perplexity, Google AI, and Claude.

### Why AutoRank?

- AI traffic is up 7x since January 2024
- AI-driven orders are up 11x
- 73% of e-commerce brands are invisible in AI recommendations
- Better ranking = direct revenue

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3001](http://localhost:3001) (or whatever port is shown)

## User Flow

The prototype follows this user journey:

1. **Landing Page** (`/`) - Value proposition, features, and CTAs
2. **Enter Store URL** (`/analyze`) - User inputs their Shopify/e-commerce URL
3. **Select Region** (`/analyze/region`) - Choose target market and language
4. **Running Analysis** (`/analyze/running`) - Animated screen showing 25+ prompts being tested
5. **Results Dashboard** (`/analyze/results`) - Show visibility score, competitor analysis, and product performance
6. **Sign-up** (`/signup`) - Email capture with waitlist messaging

## Features

### Core Screens
- Modern landing page with features showcase
- Multi-step analysis flow
- Real-time progress visualization
- Comprehensive results dashboard
- Email capture with success state

### Components
- `FeatureCard` - Feature highlights on landing page
- `MetricCard` - Display key metrics and statistics
- `Chart` - SVG-based line chart for trends
- `ResultsTable` - Product/prompt analysis table
- `ProgressBar` - Animated loading indicator

### Mock Data
All data is simulated via `lib/mockData.ts`:
- Sample e-commerce products
- AI prompts and results
- Competitor intelligence
- Visibility trends over time

## Project Structure

```
concept-demo/
├── app/
│   ├── analyze/
│   │   ├── page.tsx           # Store URL entry
│   │   ├── region/page.tsx    # Region selection
│   │   ├── running/page.tsx   # Analysis in progress
│   │   └── results/page.tsx   # Results dashboard
│   ├── signup/page.tsx        # Email capture
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Landing page
│   └── globals.css            # Global styles & animations
├── components/
│   ├── FeatureCard.tsx
│   ├── MetricCard.tsx
│   ├── Chart.tsx
│   ├── ResultsTable.tsx
│   └── ProgressBar.tsx
└── lib/
    └── mockData.ts            # All mock data
```

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **React 18** - UI library

## Design Principles

- Clean, modern, professional aesthetic
- Data-focused visualizations
- Smooth animations and transitions
- Responsive mobile-first design
- Dark mode support

## Development

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Note

This is a **visual prototype only**. All data is mocked and no actual API calls or backend functionality is implemented. The prototype is designed to demonstrate the user experience and value proposition of the AutoRank product concept.

## License

MIT

