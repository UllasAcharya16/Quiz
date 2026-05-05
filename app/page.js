import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex-1">
      {/* Navigation */}

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="text-2xl font-black tracking-tighter bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
          QUIZ.PRO
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
          <Link href="/faculty" className="hover:text-white transition-colors">Add Questions</Link>
          <Link href="/generate" className="hover:text-white transition-colors">Generate Quiz</Link>
          <Link href="/join" className="hover:text-white transition-colors">Join Session</Link>
        </div>
        <Link href="/join" className="px-6 py-2 text-sm font-bold bg-white text-black rounded-full hover:bg-gray-200 transition-all">
          Join Quiz
        </Link>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center pt-20 px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-purple-400 mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
          </span>
          Next-Gen Learning Platform
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black tracking-tight mb-6 bg-gradient-to-b from-white to-gray-600 bg-clip-text text-transparent">
          Master Math <br /> with QuizPro.
        </h1>
        
        <p className="max-w-2xl text-lg md:text-xl text-gray-400 mb-12 leading-relaxed font-medium">
          Whether you're a teacher creating challenges or a student mastering algebra, 
          QuizPro is the ultimate tool for academic excellence.
        </p>

        <div className="flex flex-col sm:flex-row gap-6">
          <Link 
            href="/generate" 
            className="px-10 py-5 bg-purple-600 hover:bg-purple-700 text-white font-black rounded-2xl transition-all shadow-[0_0_30px_rgba(147,51,234,0.3)] hover:scale-105"
          >
            Create a Quiz
          </Link>
          <Link 
            href="/join" 
            className="px-10 py-5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-black rounded-2xl transition-all backdrop-blur-sm hover:scale-105"
          >
            Join a Session
          </Link>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32 max-w-7xl mx-auto w-full px-8 pb-32">
          <Link href="/faculty" className="group p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.05] hover:border-white/10 transition-all cursor-pointer">
            <div className="w-14 h-14 rounded-2xl bg-purple-600/20 flex items-center justify-center text-purple-400 mb-8 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4">Faculty Tools</h3>
            <p className="text-gray-500 leading-relaxed font-medium">
              Manually add custom questions with options and difficulty levels to the global pool.
            </p>
          </Link>

          <Link href="/generate" className="group p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.05] hover:border-white/10 transition-all cursor-pointer">
            <div className="w-14 h-14 rounded-2xl bg-blue-600/20 flex items-center justify-center text-blue-400 mb-8 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4">Smart Generator</h3>
            <p className="text-gray-500 leading-relaxed font-medium">
              Instantly create full quizzes with AI-generated math problems and QR invite codes.
            </p>
          </Link>

          <Link href="/join" className="group p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.05] hover:border-white/10 transition-all cursor-pointer">
            <div className="w-14 h-14 rounded-2xl bg-green-600/20 flex items-center justify-center text-green-400 mb-8 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4">Instant Play</h3>
            <p className="text-gray-500 leading-relaxed font-medium">
              Students can enter a code or scan a QR to immediately begin their session.
            </p>
          </Link>
        </div>
      </main>
      
      <footer className="relative z-10 border-t border-white/5 py-12 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-gray-500 text-sm font-medium">
          <div>© 2026 QuizPro | Built with Next.js & MongoDB</div>
          <div className="flex gap-8">
            <Link href="/faculty" className="hover:text-white transition-colors">Faculty Portal</Link>
            <Link href="/generate" className="hover:text-white transition-colors">Create</Link>
            <Link href="/join" className="hover:text-white transition-colors">Join</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
