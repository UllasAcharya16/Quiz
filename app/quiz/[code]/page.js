'use client';

import { useState, useEffect, use } from 'react';
import axios from '@/lib/axios';
import { useRouter } from 'next/navigation';

export default function QuizPage({ params }) {
  const { code } = use(params);
  const router = useRouter();

  const [quiz, setQuiz] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [finished, setFinished] = useState(false);

  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const response = await axios.get(`/quiz/${code}`);
        if (response.data.success) {
          setQuiz(response.data.data);
          // Optional: You could set time based on question count
          // setTimeLeft(response.data.data.questions.length * 60);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load quiz.');
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [code]);

  // Timer logic
  useEffect(() => {
    if (loading || finished || error) return;

    if (timeLeft <= 0) {
      setFinished(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, loading, finished, error]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleNext = () => {
    const newAnswers = [...answers];
    newAnswers[currentIdx] = selectedOption;
    setAnswers(newAnswers);

    if (currentIdx < quiz.questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(answers[currentIdx + 1] || null);
    } else {
      setFinished(true);
    }
  };

  const calculateScore = () => {
    let score = 0;
    quiz.questions.forEach((q, i) => {
      if (answers[i] === q.answer) score++;
    });
    return score;
  };

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4">
      <h1 className="text-2xl font-bold text-red-500 mb-4">Error</h1>
      <p className="text-gray-400 mb-8">{error}</p>
      <button onClick={() => router.push('/join')} className="px-6 py-3 bg-white text-black rounded-xl font-bold">Try Another Code</button>
    </div>
  );

  if (finished) {
    const score = calculateScore();
    const total = quiz.questions.length;
    const percentage = Math.round((score / total) * 100);

    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <div className="relative z-10 max-w-xl w-full">
          <div className="bg-[#0f0f0f] border border-white/10 rounded-[2.5rem] p-10 md:p-12 text-center shadow-2xl backdrop-blur-xl">
            {/* Circular Progress */}
            <div className="relative w-40 h-40 mx-auto mb-10">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="80" cy="80" r="70"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-white/5"
                />
                <circle
                  cx="80" cy="80" r="70"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={440}
                  strokeDashoffset={440 - (440 * percentage) / 100}
                  strokeLinecap="round"
                  className={`transition-all duration-1000 ease-out ${
                    percentage >= 70 ? 'text-green-500' : percentage >= 40 ? 'text-yellow-500' : 'text-red-500'
                  }`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-black">{percentage}%</span>
              </div>
            </div>

            <h1 className="text-3xl font-black mb-2 tracking-tight">Performance Report</h1>
            <p className="text-gray-500 font-medium mb-10">Great effort! Here is how you performed in this session.</p>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4 mb-10">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">Total</span>
                <span className="text-2xl font-black">{total}</span>
              </div>
              <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-4">
                <span className="text-xs font-bold text-green-500/50 uppercase tracking-widest block mb-1">Correct</span>
                <span className="text-2xl font-black text-green-500">{score}</span>
              </div>
              <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4">
                <span className="text-xs font-bold text-red-500/50 uppercase tracking-widest block mb-1">Wrong</span>
                <span className="text-2xl font-black text-red-500">{total - score}</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => window.location.reload()} 
                className="flex-1 py-5 bg-white text-black rounded-2xl font-black text-lg hover:bg-gray-200 transition-all active:scale-95 shadow-xl"
              >
                Retake Quiz
              </button>
              <button 
                onClick={() => router.push('/')} 
                className="flex-1 py-5 bg-white/5 border border-white/10 rounded-2xl font-black text-lg hover:bg-white/10 transition-all active:scale-95"
              >
                Exit Session
              </button>
            </div>
          </div>
          
          <p className="mt-8 text-center text-gray-600 text-xs font-medium uppercase tracking-[0.2em]">
            Quiz Code: {code} • No Login Required
          </p>
        </div>
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentIdx];

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header Stats */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">Session ID</span>
            <span className="text-xl font-mono font-bold text-white tracking-wider">{code}</span>
          </div>
          
          <div className={`px-6 py-3 rounded-2xl border transition-all ${
            timeLeft < 60 ? 'bg-red-500/10 border-red-500/50 text-red-500 animate-pulse' : 'bg-white/5 border-white/10 text-white'
          }`}>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">Time Remaining</span>
            <span className="text-2xl font-black font-mono">{formatTime(timeLeft)}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Question {currentIdx + 1} of {quiz.questions.length}</span>
            <span className="text-xs font-bold text-purple-400 uppercase tracking-widest">{quiz.difficulty} mode</span>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-600 to-blue-500 transition-all duration-500" 
              style={{ width: `${((currentIdx + 1) / quiz.questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question Area */}
        <div className="bg-[#0f0f0f] border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl backdrop-blur-xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-10 leading-tight">
            {currentQuestion.question}
          </h2>

          <div className="grid grid-cols-1 gap-4 mb-12">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedOption(option)}
                className={`w-full p-6 text-left rounded-2xl border transition-all text-lg font-medium ${
                  selectedOption === option 
                  ? 'bg-purple-600 border-purple-500 text-white shadow-[0_0_20px_rgba(147,51,234,0.3)] scale-[1.02]' 
                  : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                    selectedOption === option ? 'bg-white/20' : 'bg-white/5'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {option}
                </div>
              </button>
            ))}
          </div>

          <div className="flex justify-between items-center">
            <button
              onClick={() => {
                if (currentIdx > 0) setCurrentIdx(currentIdx - 1);
              }}
              disabled={currentIdx === 0}
              className={`px-8 py-4 rounded-2xl font-bold transition-all ${
                currentIdx === 0 ? 'opacity-0 pointer-events-none' : 'text-gray-400 hover:text-white'
              }`}
            >
              Previous
            </button>
            
            <button
              onClick={handleNext}
              disabled={!selectedOption}
              className={`px-10 py-4 rounded-2xl font-extrabold text-lg transition-all ${
                !selectedOption 
                ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                : 'bg-white text-black hover:bg-gray-200 shadow-xl active:scale-95'
              }`}
            >
              {currentIdx === quiz.questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            </button>
          </div>
        </div>

        <div className="mt-8 text-center text-gray-600 text-xs">
          Session ID: {code} • Powered by QuizPro
        </div>
      </div>
    </div>
  );
}
