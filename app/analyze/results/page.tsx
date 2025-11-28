"use client";

import Link from "next/link";
import { useState } from "react";
import MetricCard from "@/components/MetricCard";
import Chart from "@/components/Chart";
import ResultsTable from "@/components/ResultsTable";
import { mockAnalysisResult } from "@/lib/mockData";

export default function ResultsPage() {
  const [showSignup, setShowSignup] = useState(false);
  const result = mockAnalysisResult;

  const handleViewMore = () => {
    setShowSignup(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            AutoRank
          </Link>
          <Link
            href="/signup"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Get Full Access
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Your AI Visibility Report
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Here's how your products are performing in AI recommendations
          </p>
        </div>

        {/* Main Visibility Score */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-12 mb-8 animate-fade-in relative overflow-hidden">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3">
                AI DECISION SHARE
              </div>
              <div className="flex items-baseline gap-4 mb-4">
                <div className="text-7xl font-bold text-red-600 dark:text-red-400">
                  {result.overallVisibility}%
                </div>
                <div className="flex items-center text-red-600 dark:text-red-400">
                  <span className="text-2xl">↓</span>
                  <span className="text-lg font-medium ml-1">
                    {result.industryAverage - result.overallVisibility}%
                  </span>
                </div>
              </div>
              <div className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                Below Industry Average ({result.industryAverage}%)
              </div>
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                <p className="text-sm text-red-800 dark:text-red-200">
                  <strong>Critical:</strong> Your products appear in only {result.overallVisibility}% of 
                  relevant AI queries. Competitors are capturing {result.industryAverage}% visibility, 
                  meaning you're losing significant potential revenue.
                </p>
              </div>
            </div>
            
            <div>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                  Visibility Trend
                </h3>
                <Chart data={result.visibilityHistory} height={250} />
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8 animate-fade-in">
          <MetricCard
            label="Products Analyzed"
            value={result.products.length}
            variant="primary"
          />
          <MetricCard
            label="Prompts Tested"
            value={result.prompts.length}
            variant="default"
          />
          <MetricCard
            label="Top Ranking"
            value={`#${Math.min(...result.products.map(p => p.rank))}`}
            variant="primary"
          />
          <MetricCard
            label="Avg. Position"
            value="5.2"
            variant="warning"
          />
        </div>

        {/* Product Performance */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8 animate-fade-in">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
            Product Performance
          </h2>
          <div className="space-y-4">
            {result.products.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-6 p-6 bg-gray-50 dark:bg-gray-700 rounded-lg hover:shadow-md transition-shadow"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {product.category}
                  </p>
                </div>
                <div className="text-center px-6">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    {product.visibility}%
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    Visibility
                  </div>
                </div>
                <div className="text-center px-6">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    #{product.rank}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    Avg. Rank
                  </div>
                </div>
                <div className="text-center px-6">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    {product.mentions}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    Mentions
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Competitor Analysis */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8 animate-fade-in">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
            Top Competitors
          </h2>
          <div className="space-y-4">
            {result.competitors.map((competitor, index) => (
              <div
                key={index}
                className="flex items-center gap-6 p-6 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    {competitor.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Featured products: {competitor.products.join(", ")}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1">
                    {competitor.visibility}%
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    Visibility Score
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Prompt Breakdown - Preview */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8 animate-fade-in relative">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
            Prompt Analysis
          </h2>
          <ResultsTable
            data={result.prompts.slice(0, 5).map((p) => ({
              prompt: p.text,
              yourProduct: p.yourProductShown,
              competitor: p.competitorShown,
              position: p.position,
            }))}
          />
          
          {/* Blur overlay for locked content */}
          <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-gray-800 via-white/80 dark:via-gray-800/80 to-transparent flex items-end justify-center pb-12 rounded-2xl">
            <button
              onClick={handleViewMore}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-lg font-semibold rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all hover:scale-105 shadow-xl"
            >
              Unlock Full Analysis
            </button>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-primary rounded-2xl p-12 text-center text-white animate-fade-in">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Improve Your Rankings?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Get automated optimization, full competitive analysis, and ongoing monitoring
          </p>
          <Link
            href="/signup"
            className="inline-block px-10 py-4 bg-white text-blue-600 text-lg font-semibold rounded-lg hover:bg-gray-100 transition-all hover:scale-105 shadow-xl"
          >
            Start Free Trial
          </Link>
        </div>
      </div>

      {/* Signup Modal */}
      {showSignup && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-8 animate-fade-in">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Unlock Full Analysis
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Get complete insights and optimization recommendations
              </p>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={() => setShowSignup(false)}
                className="flex-1 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
              <Link
                href="/signup"
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-center"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

