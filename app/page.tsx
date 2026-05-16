'use client';

import { useState } from 'react';
import VisualizationRenderer from './components/VisualizationRenderer';
import Header3D from './components/Header3D';
import { parsePrompt } from './utils/parser';
import { testCases } from './data/testCases';
import { ParsedPrompt } from './types/schema';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [parsed, setParsed] = useState<ParsedPrompt | null>(null);

  const handleParse = async () => {
    try {
      const res = await fetch('/api/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      const result: ParsedPrompt = await res.json();
      setParsed(result);
    } catch (err) {
      console.error('parse API error', err);
      // fallback
      setParsed(parsePrompt(prompt));
    }
  };

  const loadTestCase = (testCase: string) => {
    setPrompt(testCase);
    setParsed(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Header3D />
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Prompt-to-Visualizer Engine
                </h1>
                <p className="text-gray-600 mt-1">Transform natural language into interactive network simulations</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Input */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Enter Your Prompt
              </h2>
              
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-700 placeholder-gray-400"
                placeholder="e.g., Show TCP 3-way handshake with packet loss"
              />
              
              <button
                onClick={handleParse}
                className="w-full mt-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                Generate Visualization
              </button>
            </div>

            {/* Test Cases */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 mt-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Try These Examples
              </h3>
              
              <div className="space-y-3">
                {testCases.map((testCase, index) => (
                  <button
                    key={index}
                    onClick={() => loadTestCase(testCase)}
                    className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 hover:border-gray-300 transition-all duration-200 group"
                  >
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-sm text-gray-700 group-hover:text-gray-900">{testCase}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Output */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 min-h-[600px]">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <svg className="w-5 h-5 mr-2 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Visualization Output
              </h2>
              
              {parsed ? (
                <div className="space-y-6">
                  {/* Visualization */}
                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <VisualizationRenderer parsedPrompt={parsed} />
                  </div>
                  
                  {/* Parsed Data Summary */}
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border border-blue-200">
                    <h3 className="font-semibold text-gray-800 mb-2">Parsed Concept: {parsed.concept}</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-gray-600">Visualization Type:</span>
                        <span className="ml-2 text-blue-600">{parsed.viz_type}</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-600">Interactivity:</span>
                        <span className="ml-2 text-purple-600">{parsed.interactivity.join(', ')}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Raw JSON (collapsible) */}
                  <details className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    <summary className="cursor-pointer text-white font-sans font-medium mb-2">View Raw JSON Data</summary>
                    <pre className="overflow-auto max-h-64">{JSON.stringify(parsed, null, 2)}</pre>
                  </details>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-96 text-gray-400">
                  <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <p className="text-lg font-medium">Enter a prompt and click "Generate Visualization"</p>
                  <p className="text-sm mt-2">Your interactive network simulation will appear here</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p>&copy; 2026 Prompt-to-Visualizer Engine. Built with Next.js and Three.js.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
