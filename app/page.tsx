import Link from "next/link";
import FeatureCard from "@/components/FeatureCard";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            AutoRank
          </div>
          <nav className="flex gap-6 items-center">
            <Link href="#features" className="text-gray-600 dark:text-gray-300 hover:text-blue-600">
              Features
            </Link>
            <Link href="#how-it-works" className="text-gray-600 dark:text-gray-300 hover:text-blue-600">
              How It Works
            </Link>
            <Link
              href="/analyze"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Try Free
            </Link>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-20 text-center">
          <div className="animate-fade-in">
            <h1 className="text-6xl font-bold mb-6 text-gray-900 dark:text-white">
              See How Your Products Rank
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                in AI Recommendations
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              AI traffic is up 7x since January. Make sure your e-commerce products are visible 
              in ChatGPT, Perplexity, and Google AI answers.
            </p>
            <div className="flex gap-4 justify-center mb-12">
              <Link
                href="/analyze"
                className="px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-all hover:scale-105 shadow-lg"
              >
                Analyze Your Store
              </Link>
              <a
                href="#how-it-works"
                className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-lg font-semibold rounded-lg hover:shadow-lg transition-all border border-gray-200 dark:border-gray-700"
              >
                See How It Works
              </a>
            </div>
            
            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto mb-16">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
                <div className="text-4xl font-bold text-blue-600 mb-2">7x</div>
                <div className="text-gray-600 dark:text-gray-400">AI Traffic Growth</div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
                <div className="text-4xl font-bold text-indigo-600 mb-2">11x</div>
                <div className="text-gray-600 dark:text-gray-400">AI-Driven Orders</div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
                <div className="text-4xl font-bold text-purple-600 mb-2">73%</div>
                <div className="text-gray-600 dark:text-gray-400">Brands Invisible</div>
              </div>
            </div>
          </div>

          {/* Dashboard Mockup */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-8 max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-8 h-96 flex flex-col items-center justify-center">
              <div className="w-full max-w-2xl space-y-4">
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-1/2"></div>
                    </div>
                    <div className="text-3xl font-bold text-blue-600">27%</div>
                  </div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md h-32">
                  <div className="flex items-end h-full gap-2">
                    {[40, 55, 48, 62, 58, 70].map((height, i) => (
                      <div key={i} className="flex-1 bg-gradient-to-t from-blue-500 to-indigo-600 rounded-t" style={{height: `${height}%`}}></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-white dark:bg-gray-900 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white">
              Everything You Need to Win in AI Search
            </h2>
            <p className="text-xl text-center text-gray-600 dark:text-gray-400 mb-16 max-w-3xl mx-auto">
              Comprehensive AEO (Answer Engine Optimization) tools built specifically for e-commerce brands
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard
                icon={
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                }
                title="AI Shelf Report"
                description="Get real-time visibility into how your products appear in ChatGPT, Perplexity, Google AI, and other answer engines. Track rankings, mentions, and trends over time."
                image="Dashboard Preview"
              />
              
              <FeatureCard
                icon={
                  <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                }
                title="Automated Optimization"
                description="Continuously optimize your product listings with best practices, competitive analysis, and AI-specific optimization to improve your visibility."
                image="Optimization Engine"
              />
              
              <FeatureCard
                icon={
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                }
                title="Competitor Intelligence"
                description="See exactly which competitors are ranking for your category and why. Get actionable insights to outrank them in AI recommendations."
                image="Competitor Analysis"
              />
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-center mb-16 text-gray-900 dark:text-white">
              Get Results in Under 10 Minutes
            </h2>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: "1", title: "Enter Your Store", desc: "Connect your Shopify or e-commerce store URL" },
                { step: "2", title: "We Analyze", desc: "Run 25+ prompts across multiple AI engines" },
                { step: "3", title: "See Results", desc: "View your visibility score and competitor intel" },
                { step: "4", title: "Optimize", desc: "Get automated optimization recommendations" },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">{item.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-primary text-white">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Dominate AI Search Results?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join leading e-commerce brands optimizing for the AI-first future
            </p>
            <Link
              href="/analyze"
              className="inline-block px-10 py-4 bg-white text-blue-600 text-lg font-semibold rounded-lg hover:bg-gray-100 transition-all hover:scale-105 shadow-xl"
            >
              Analyze Your Store Free
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent mb-4">
            AutoRank
          </div>
          <p className="mb-4">Answer Engine Optimization for E-commerce</p>
          <div className="flex gap-6 justify-center">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

