import React from 'react';
import Navbar from '../components/Navbar';
import { Plus, MessageSquare } from 'lucide-react';

export default function Feedback() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-24">
          <h1 className="text-3xl font-bold">Feedback</h1>
          <button className="flex items-center gap-2 bg-[#2563eb] hover:bg-blue-600 px-5 py-2.5 rounded-xl font-bold transition-all text-sm border-none cursor-pointer outline-none shadow-[0_4px_14px_rgba(37,99,235,0.2)]">
            <Plus size={18} />
            Create Feedback
          </button>
        </div>

        {/* Empty State Section */}
        <div className="flex flex-col items-center justify-center pt-10">
          <div className="w-20 h-20 bg-zinc-900/50 rounded-2xl flex items-center justify-center mb-6 text-zinc-600 border border-zinc-800/50">
            <MessageSquare size={40} strokeWidth={1.5} />
          </div>
          
          <h2 className="text-xl font-bold text-zinc-200 mb-2 tracking-tight">No feedback yet</h2>
          <p className="text-zinc-500 text-sm mb-10 text-center max-w-xs">
            Share your thoughts and help us improve!
          </p>
          
          <button className="bg-[#2563eb] hover:bg-blue-600 px-8 py-3 rounded-xl font-bold text-sm transition-all border-none cursor-pointer outline-none shadow-[0_4px_14px_rgba(37,99,235,0.2)]">
            Submit Your First Feedback
          </button>
        </div>
      </main>
    </div>
  );
}
