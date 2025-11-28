"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegionPage() {
  const [region, setRegion] = useState("United States");
  const [language, setLanguage] = useState("English (en)");
  const router = useRouter();

  const handleContinue = () => {
    // Store selections
    if (typeof window !== "undefined") {
      sessionStorage.setItem("region", region);
      sessionStorage.setItem("language", language);
    }
    
    // Navigate to running screen
    router.push("/analyze/running");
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
        <div className="w-full max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Form */}
            <div className="animate-fade-in">
              <Link 
                href="/analyze"
                className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-8"
              >
                ← Back
              </Link>

              <h1 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">
                Which region do you want to run your prompts in?
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-12">
                Choose the primary region that your audience is located, so that 
                you get the most relevant results for your brand.
              </p>

              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
                <div className="mb-8">
                  <label htmlFor="region" className="block text-sm font-medium mb-3 text-gray-700 dark:text-gray-300">
                    Region
                  </label>
                  <div className="relative">
                    <select
                      id="region"
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      className="w-full px-6 py-4 text-lg border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white appearance-none cursor-pointer"
                    >
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Canada</option>
                      <option>Australia</option>
                      <option>Germany</option>
                      <option>France</option>
                      <option>India</option>
                      <option>Japan</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-6 text-gray-700 dark:text-gray-300">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <label htmlFor="language" className="block text-sm font-medium mb-3 text-gray-700 dark:text-gray-300">
                    Language
                  </label>
                  <div className="relative">
                    <select
                      id="language"
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full px-6 py-4 text-lg border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white appearance-none cursor-pointer"
                    >
                      <option>English (en)</option>
                      <option>Spanish (es)</option>
                      <option>French (fr)</option>
                      <option>German (de)</option>
                      <option>Italian (it)</option>
                      <option>Portuguese (pt)</option>
                      <option>Japanese (ja)</option>
                      <option>Mandarin (zh)</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-6 text-gray-700 dark:text-gray-300">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                      </svg>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleContinue}
                  className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-lg font-semibold rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all hover:scale-105 shadow-lg"
                >
                  Continue
                </button>
              </div>
            </div>

            {/* Right Side - World Map Visual */}
            <div className="hidden lg:block animate-fade-in">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
                <div className="aspect-square bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-xl flex items-center justify-center relative overflow-hidden">
                  {/* Simplified world map visualization */}
                  <svg viewBox="0 0 400 300" className="w-full h-full opacity-60">
                    {/* Decorative dots representing global coverage */}
                    <circle cx="80" cy="100" r="8" fill="#3B82F6" className="animate-pulse-slow" />
                    <circle cx="200" cy="80" r="8" fill="#6366F1" className="animate-pulse-slow" />
                    <circle cx="320" cy="120" r="8" fill="#8B5CF6" className="animate-pulse-slow" />
                    <circle cx="150" cy="180" r="8" fill="#3B82F6" className="animate-pulse-slow" />
                    <circle cx="280" cy="200" r="8" fill="#6366F1" className="animate-pulse-slow" />
                    
                    {/* Connection lines */}
                    <line x1="80" y1="100" x2="200" y2="80" stroke="#3B82F6" strokeWidth="2" opacity="0.3" />
                    <line x1="200" y1="80" x2="320" y2="120" stroke="#6366F1" strokeWidth="2" opacity="0.3" />
                    <line x1="150" y1="180" x2="280" y2="200" stroke="#8B5CF6" strokeWidth="2" opacity="0.3" />
                    
                    {/* Simplified continents shapes */}
                    <text x="200" y="150" textAnchor="middle" fill="#3B82F6" fontSize="48" fontWeight="bold" opacity="0.2">
                      🌍
                    </text>
                  </svg>
                  
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl mb-4">🌎</div>
                      <div className="text-gray-600 dark:text-gray-300 font-medium">
                        Global Coverage
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                        Analyze across 8+ regions
                      </div>
                    </div>
                  </div>
                </div>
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

