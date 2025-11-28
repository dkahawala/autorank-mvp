"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AnalyzePage() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!url) {
      setError("Please enter a store URL");
      return;
    }
    
    if (!url.includes(".")) {
      setError("Please enter a valid URL");
      return;
    }
    
    // Store the URL in sessionStorage for later use
    if (typeof window !== "undefined") {
      sessionStorage.setItem("storeUrl", url);
    }
    
    // Navigate to region selection
    router.push("/analyze/region");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            AutoRank
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              Let's Analyze Your Store
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Enter your Shopify or e-commerce store URL to see how your products 
              rank in AI recommendations
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-12">
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label htmlFor="storeUrl" className="block text-sm font-medium mb-3 text-gray-700 dark:text-gray-300">
                  Store URL
                </label>
                <input
                  type="text"
                  id="storeUrl"
                  value={url}
                  onChange={(e) => {
                    setUrl(e.target.value);
                    setError("");
                  }}
                  className={`w-full px-6 py-4 text-lg border ${
                    error ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                  } rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white`}
                  placeholder="yourbrand.com or yourbrand.myshopify.com"
                />
                {error && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-lg font-semibold rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all hover:scale-105 shadow-lg"
              >
                Continue
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                We'll analyze your top products across 25+ AI-powered search queries 
                to show you exactly where you stand
              </p>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 grid grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                25+
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Prompts Tested
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
                4
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                AI Engines
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                &lt;10min
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Analysis Time
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="fixed top-20 right-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"></div>
      <div className="fixed bottom-20 left-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"></div>
    </div>
  );
}

