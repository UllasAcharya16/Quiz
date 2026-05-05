'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function JoinQuizPage() {
  const [code, setCode] = useState('');
  const router = useRouter();

  const handleJoin = (e) => {
    e.preventDefault();
    if (code.trim()) {
      router.push(`/quiz/${code.trim().toUpperCase()}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black tracking-tight mb-3">Join a Quiz</h1>
          <p className="text-gray-400">Enter your access code to start the challenge.</p>
        </div>

        <div className="bg-[#0f0f0f] border border-white/10 rounded-3xl p-8 shadow-2xl backdrop-blur-xl">
          <form onSubmit={handleJoin} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 ml-1">
                Access Code
              </label>
              <input
                type="text"
                required
                placeholder="e.g. QUIZ-A7B2C"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-2xl font-mono text-center tracking-widest text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-700"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full py-5 rounded-2xl bg-white text-black font-black text-xl hover:bg-gray-200 transition-all shadow-xl active:scale-95"
            >
              Enter Session
            </button>
          </form>
        </div>

        <div className="mt-8 text-center">
          <button 
            onClick={() => router.push('/')}
            className="text-gray-500 hover:text-white transition-colors text-sm font-medium"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
