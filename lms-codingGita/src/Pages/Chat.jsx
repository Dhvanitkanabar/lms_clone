import React from 'react';
import Navbar from '../components/Navbar';

export default function Chat() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-indigo-500/30">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-1">Chat Groups</h1>
          <p className="text-zinc-500 text-sm font-medium">Groups assigned to you and universal groups.</p>
        </div>

        {/* Empty State Section */}
        <div className="pt-4">
          <p className="text-zinc-400 text-base font-medium">No groups assigned to you yet.</p>
        </div>
      </main>
    </div>
  );
}
