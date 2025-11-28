// Mock data for AutoRank prototype

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  visibility: number; // percentage
  mentions: number;
  rank: number;
}

export interface Prompt {
  id: string;
  text: string;
  category: string;
  yourProductShown: boolean;
  competitorShown: string | null;
  position: number | null;
}

export interface Competitor {
  name: string;
  visibility: number;
  products: string[];
}

export interface VisibilityDataPoint {
  date: string;
  visibility: number;
}

export interface AnalysisResult {
  overallVisibility: number;
  industryAverage: number;
  trend: "up" | "down" | "stable";
  trendPercentage: number;
  products: Product[];
  prompts: Prompt[];
  competitors: Competitor[];
  visibilityHistory: VisibilityDataPoint[];
}

// Sample e-commerce products
export const sampleProducts: Product[] = [
  {
    id: "1",
    name: "Premium Running Shoes - CloudFit Pro",
    category: "Athletic Footwear",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    visibility: 34,
    mentions: 12,
    rank: 3,
  },
  {
    id: "2",
    name: "Vitamin C Brightening Serum",
    category: "Skincare",
    price: 42.00,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400",
    visibility: 18,
    mentions: 7,
    rank: 5,
  },
  {
    id: "3",
    name: "Wireless Noise-Canceling Headphones",
    category: "Electronics",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    visibility: 28,
    mentions: 9,
    rank: 4,
  },
  {
    id: "4",
    name: "Organic Cotton Yoga Mat",
    category: "Fitness",
    price: 68.00,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400",
    visibility: 12,
    mentions: 4,
    rank: 7,
  },
  {
    id: "5",
    name: "Stainless Steel Water Bottle",
    category: "Drinkware",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400",
    visibility: 8,
    mentions: 3,
    rank: 9,
  },
];

// Sample prompts and results
export const samplePrompts: Prompt[] = [
  {
    id: "1",
    text: "Best running shoes for flat feet",
    category: "Athletic Footwear",
    yourProductShown: true,
    competitorShown: null,
    position: 3,
  },
  {
    id: "2",
    text: "Top rated running shoes under $150",
    category: "Athletic Footwear",
    yourProductShown: false,
    competitorShown: "Nike",
    position: null,
  },
  {
    id: "3",
    text: "Best vitamin C serum under $50",
    category: "Skincare",
    yourProductShown: true,
    competitorShown: null,
    position: 5,
  },
  {
    id: "4",
    text: "Affordable vitamin C serum for sensitive skin",
    category: "Skincare",
    yourProductShown: false,
    competitorShown: "The Ordinary",
    position: null,
  },
  {
    id: "5",
    text: "Best wireless headphones for work from home",
    category: "Electronics",
    yourProductShown: true,
    competitorShown: null,
    position: 4,
  },
  {
    id: "6",
    text: "Noise canceling headphones under $200",
    category: "Electronics",
    yourProductShown: false,
    competitorShown: "Sony",
    position: null,
  },
  {
    id: "7",
    text: "Best yoga mat for beginners",
    category: "Fitness",
    yourProductShown: false,
    competitorShown: "Manduka",
    position: null,
  },
  {
    id: "8",
    text: "Eco-friendly yoga mat",
    category: "Fitness",
    yourProductShown: true,
    competitorShown: null,
    position: 7,
  },
  {
    id: "9",
    text: "Best insulated water bottle",
    category: "Drinkware",
    yourProductShown: false,
    competitorShown: "Hydro Flask",
    position: null,
  },
  {
    id: "10",
    text: "Stainless steel water bottle for gym",
    category: "Drinkware",
    yourProductShown: false,
    competitorShown: "Yeti",
    position: null,
  },
];

// Competitor data
export const sampleCompetitors: Competitor[] = [
  {
    name: "Nike",
    visibility: 68,
    products: ["Air Zoom Pegasus", "React Infinity Run"],
  },
  {
    name: "The Ordinary",
    visibility: 72,
    products: ["Vitamin C Suspension 23%", "Ascorbyl Glucoside Solution"],
  },
  {
    name: "Sony",
    visibility: 65,
    products: ["WH-1000XM5", "WF-1000XM4"],
  },
  {
    name: "Manduka",
    visibility: 58,
    products: ["PRO Yoga Mat", "PROlite Yoga Mat"],
  },
  {
    name: "Hydro Flask",
    visibility: 71,
    products: ["Wide Mouth 32oz", "Standard Mouth 21oz"],
  },
];

// Visibility history (last 6 months)
export const visibilityHistory: VisibilityDataPoint[] = [
  { date: "May '24", visibility: 18 },
  { date: "Jun '24", visibility: 22 },
  { date: "Jul '24", visibility: 24 },
  { date: "Aug '24", visibility: 21 },
  { date: "Sep '24", visibility: 25 },
  { date: "Oct '24", visibility: 27 },
  { date: "Nov '24", visibility: 27 },
];

// Full analysis result
export const mockAnalysisResult: AnalysisResult = {
  overallVisibility: 27,
  industryAverage: 48,
  trend: "up",
  trendPercentage: 5,
  products: sampleProducts,
  prompts: samplePrompts,
  competitors: sampleCompetitors,
  visibilityHistory: visibilityHistory,
};

// Sample prompts for running screen
export const runningPrompts = [
  "Best running shoes for flat feet",
  "Top rated vitamin C serum under $50",
  "Best wireless headphones for work from home",
  "Best gifts for new parents who travel",
  "Eco-friendly yoga mat for beginners",
  "Best insulated water bottle for hiking",
  "Top rated noise canceling headphones",
  "Best skincare routine for dry skin",
  "Affordable running shoes for marathons",
  "Best fitness tracker under $100",
  "Top protein powder for muscle gain",
  "Best travel backpack with laptop compartment",
  "Comfortable running shoes for wide feet",
  "Best anti-aging serum for sensitive skin",
  "Top rated standing desk under $500",
  "Best ergonomic office chair",
  "Affordable smart watch for fitness",
  "Best blue light blocking glasses",
  "Top rated meal prep containers",
  "Best resistance bands for home workouts",
  "Affordable air purifier for allergies",
  "Best organic cotton sheets",
  "Top rated coffee maker under $200",
  "Best reusable shopping bags",
  "Top rated electric toothbrush",
];

// AI Engines
export const aiEngines = [
  { id: "chatgpt", name: "ChatGPT", color: "#10A37F" },
  { id: "perplexity", name: "Perplexity", color: "#6B7BFF" },
  { id: "google", name: "Google AI", color: "#4285F4" },
  { id: "claude", name: "Claude", color: "#CC9B7A" },
];

