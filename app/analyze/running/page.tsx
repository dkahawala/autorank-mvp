"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { runningPrompts, aiEngines } from "@/lib/mockData";

export default function RunningPage() {
  const [currentPrompt, setCurrentPrompt] = useState(0);
  const [progress, setProgress] = useState(0);
  const router = useRouter();

  useEffect(() => {
    // Simulate running through prompts
    const totalPrompts = runningPrompts.length;
    const interval = setInterval(() => {
      setCurrentPrompt((prev) => {
        if (prev >= totalPrompts - 1) {
          clearInterval(interval);
          // Navigate to results after a short delay
          setTimeout(() => {
            router.push("/analyze/results");
          }, 1000);
          return prev;
        }
        return prev + 1;
      });
      setProgress((prev) => {
        const newProgress = ((currentPrompt + 1) / totalPrompts) * 100;
        return Math.min(newProgress, 100);
      });
    }, 200); // Change prompt every 200ms

    return () => clearInterval(interval);
  }, [currentPrompt, router]);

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
        <div className="w-full max-w-3xl">
          <div className="text-center mb-12 animate-fade-in">
            <div className="mb-8">
              <div className="spinner mx-auto mb-6"></div>
              <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                Analyzing Your Products
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Running {runningPrompts.length} prompts across multiple AI engines...
              </p>
            </div>

            {/* AI Engines */}
            <div className="flex justify-center gap-6 mb-12">
              {aiEngines.map((engine, index) => (
                <div
                  key={engine.id}
                  className="flex flex-col items-center animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mb-2 animate-pulse-slow"
                    style={{ backgroundColor: engine.color }}
                  >
                    <span className="text-white text-xl font-bold">
                      {engine.name[0]}
                    </span>
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    {engine.name}
                  </div>
                </div>
              ))}
            </div>

            {/* Progress Bar */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 mb-8">
              <div className="mb-6">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Progress
                  </span>
                  <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                    {currentPrompt + 1} / {runningPrompts.length}
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Current Prompt */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-6">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  Currently analyzing:
                </div>
                <div className="text-lg font-medium text-gray-900 dark:text-white">
                  "{runningPrompts[currentPrompt]}"
                </div>
              </div>
            </div>

            {/* Recent Prompts */}
            <div className="space-y-2 max-h-64 overflow-hidden">
              {runningPrompts.slice(0, currentPrompt).reverse().slice(0, 5).map((prompt, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-lg p-4 text-left opacity-75 animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {prompt}
                    </span>
                  </div>
                </div>
              ))}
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

