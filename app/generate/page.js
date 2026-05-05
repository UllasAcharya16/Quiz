'use client';

import { useState } from 'react';
import axios from '@/lib/axios';
import Image from 'next/image';

export default function GenerateQuizPage() {
  const [difficulty, setDifficulty] = useState('medium');
  const [numQuestions, setNumQuestions] = useState(5);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await axios.post('/quiz/generate', {
        numberOfQuestions: parseInt(numQuestions),
        difficulty: difficulty
      });

      if (response.data.success) {
        setResult(response.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate quiz. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-16 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent mb-4">
            Generate New Quiz
          </h1>
          <p className="text-gray-400">Configure your quiz settings and share the invite code.</p>
        </div>

        {/* Configuration Card */}
        {!result ? (
          <div className="bg-[#0f0f0f] border border-white/10 rounded-3xl p-8 shadow-2xl backdrop-blur-xl">
            <div className="space-y-8">
              {/* Difficulty Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-4 text-center">Select Difficulty</label>
                <div className="grid grid-cols-3 gap-4">
                  {['easy', 'medium', 'hard'].map((level) => (
                    <button
                      key={level}
                      onClick={() => setDifficulty(level)}
                      className={`py-3 rounded-2xl border transition-all capitalize font-semibold ${
                        difficulty === level 
                        ? 'bg-purple-600 border-purple-500 text-white shadow-[0_0_15px_rgba(147,51,234,0.4)]' 
                        : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Number of Questions */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-4 text-center">Number of Questions</label>
                <div className="flex justify-center gap-4">
                  {[5, 10, 15, 20].map((num) => (
                    <button
                      key={num}
                      onClick={() => setNumQuestions(num)}
                      className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-all font-bold ${
                        numQuestions === num 
                        ? 'bg-blue-600 border-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]' 
                        : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-sm text-center font-medium">
                  {error}
                </div>
              )}

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={loading}
                className={`w-full py-5 rounded-2xl font-extrabold text-xl transition-all ${
                  loading 
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                  : 'bg-white text-black hover:bg-gray-200 shadow-xl'
                }`}
              >
                {loading ? 'Generating Quiz...' : 'Create Quiz Now'}
              </button>
            </div>
          </div>
        ) : (
          /* Result Card */
          <div className="bg-[#0f0f0f] border border-white/10 rounded-3xl p-8 shadow-2xl backdrop-blur-xl animate-in fade-in zoom-in duration-500">
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              
              <h2 className="text-2xl font-bold mb-2 text-white">Quiz Created!</h2>
              <p className="text-gray-400 mb-8">Scan the QR code or use the code below to join.</p>

              {/* QR Code */}
              <div className="bg-white p-6 rounded-3xl mb-8 shadow-2xl transition-transform hover:scale-105 duration-300">
                <img src={result.qrCode} alt="Quiz QR Code" className="w-48 h-48" />
              </div>

              {/* Quiz Code Display */}
              <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-[0.2em] mb-2">Quiz Access Code</p>
                <p className="text-5xl font-black tracking-widest text-white">{result.quizCode}</p>
              </div>

              <div className="flex gap-4 w-full">
                <button 
                  onClick={() => setResult(null)}
                  className="flex-1 py-4 rounded-2xl bg-white/5 border border-white/10 font-bold hover:bg-white/10 transition-all"
                >
                  Create Another
                </button>
                <button 
                  onClick={() => window.location.href = `/quiz/${result.quizCode}`}
                  className="flex-1 py-4 rounded-2xl bg-purple-600 font-bold hover:bg-purple-500 transition-all shadow-[0_0_20px_rgba(147,51,234,0.3)]"
                >
                  Open Quiz
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="mt-12 text-center">
          <a href="/" className="text-gray-500 hover:text-white transition-colors text-sm font-medium">
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
