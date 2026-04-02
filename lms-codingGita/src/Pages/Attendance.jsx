import React from 'react';
import Navbar from '../components/Navbar';

export default function Attendance() {
  const today = '2026-03-31';

  const todayAttendance = [
    { id: 'SU0207', name: 'Industry Readiness 01', markedBy: 'Reena', status: 'present' },
    { id: 'SU0208', name: 'Industry Readiness 02', markedBy: 'Reena', status: 'present' },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-indigo-500/30">
      <Navbar />

      <main className="max-w-7xl mx-auto px-8 py-10 font-sans">
        {/* Overview Container */}
        <div className="bg-[#141414] border border-[#222] rounded-xl px-7 py-6 shadow-2xl">
          <h1 className="text-[17px] font-bold text-white mb-6">Overview</h1>

          {/* Today's Attendance Inner box */}
          <div className="bg-[#0f0f0f] border border-[#1e1e1e] rounded-xl px-5 py-5">
            <h2 className="text-base font-bold text-white mb-1">Today's Attendance</h2>
            <p className="text-[13px] text-gray-500 mb-5 font-medium tracking-tight">Date: {today}</p>

            <div className="flex flex-col gap-2.5">
              {todayAttendance.map((item, index) => (
                <div 
                  key={index} 
                  className="flex justify-between items-center bg-[#141414] border border-[#1e1e1e] rounded-lg px-4 py-3.5 transition-all hover:border-[#333]"
                >
                  <div className="space-y-0.5">
                    <h3 className="text-sm text-[#d0d0d0] font-medium tracking-tight">
                      {item.id} - {item.name}
                    </h3>
                    <p className="text-[11px] text-zinc-500 font-medium">
                      Marked by: {item.markedBy}
                    </p>
                  </div>
                  <div className={`text-xs font-bold px-3 py-1 rounded-md border text-green-400 bg-[#052e16] border-[#166534] lowercase`}>
                    {item.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
