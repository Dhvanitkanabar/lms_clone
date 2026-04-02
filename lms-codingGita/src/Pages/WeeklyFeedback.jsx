import React from 'react';
import Navbar from '../components/Navbar';
import { BookOpen } from 'lucide-react';

export default function WeeklyFeedback() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Header Section - Centered */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-extrabold mb-2 underline-offset-8">Weekly Subject Feedback</h1>
          <p className="text-zinc-500 text-base">Share your thoughts on this week's subjects</p>
        </div>

        {/* Central Catch-up Card */}
        <div className="max-w-4xl mx-auto bg-[#0c0c0e] border border-zinc-900 rounded-[32px] p-20 flex flex-col items-center justify-center shadow-2xl">
          <div className="w-20 h-20 bg-zinc-900/40 rounded-3xl flex items-center justify-center text-zinc-600 mb-8 border border-zinc-800/40">
            <BookOpen size={44} strokeWidth={1.5} />
          </div>
          
          <h2 className="text-2xl font-bold text-zinc-200 mb-3 tracking-tight">All Caught Up!</h2>
          <p className="text-zinc-500 text-sm font-medium text-center">
            No subjects available for feedback at this time.
          </p>
        </div>
      </main>
    </div>
  );
}
