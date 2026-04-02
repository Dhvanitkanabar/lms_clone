import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { Check, AlertCircle } from 'lucide-react';

export default function SemesterAttendance() {
  const [selectedSemester, setSelectedSemester] = useState(1);

  const semesters = [
    {
      id: 1,
      title: 'Semester 1',
      dateRange: '31/07/2025 - 28/01/2026',
      overallAttendance: 89,
      totalMarked: 270,
      presentCount: 239,
      absentCount: 31,
      leaveDays: 1,
      internLeaveDays: 0,
      bonusAttendance: null,
      duration: '181 days',
      startDate: '31/07/2025',
      endDate: '28/01/2026',
      status: 'Your attendance is good. Keep up the consistent attendance!',
      statusIcon: <Check size={18} />,
      statusColor: 'text-emerald-500',
      progressColor: 'bg-emerald-500'
    },
    {
      id: 2,
      title: 'Semester 2',
      dateRange: '29/01/2026 - 30/06/2026',
      overallAttendance: 55,
      totalMarked: 204,
      presentCount: 113,
      absentCount: 91,
      leaveDays: 8,
      internLeaveDays: 5,
      bonusAttendance: 58,
      bonusAttendancePct: 84,
      duration: '152 days',
      startDate: '29/01/2026',
      endDate: '30/06/2026',
      status: 'Your attendance is low. Please try to maintain a better attendance for the rest of the semester.',
      statusIcon: <AlertCircle size={18} />,
      statusColor: 'text-rose-500',
      progressColor: 'bg-rose-500'
    }
  ];

  const currentSem = semesters.find(s => s.id === selectedSemester) || semesters[0];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-indigo-500/30">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-6 font-sans">
        {/* Header Section */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-1">Semester Attendance</h1>
          <p className="text-zinc-500 text-sm">View your attendance statistics by semester</p>
        </div>

        <div className="grid grid-cols-12 gap-6 items-start">
          
          {/* Sidebar - Semesters List */}
          <div className="col-span-12 lg:col-span-3 bg-[#0c0c0e] border border-zinc-900 rounded-xl p-4">
            <h2 className="text-base font-bold mb-4 px-1">Semesters</h2>
            <div className="space-y-3">
              {semesters.map((sem) => (
                <button
                  key={sem.id}
                   onClick={() => setSelectedSemester(sem.id)}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-200 border ${
                    selectedSemester === sem.id
                      ? 'bg-[#151b2d] border-[#2563eb]'
                      : 'bg-[#0a0a0c] border-[#1e1e1e] hover:border-zinc-800'
                  }`}
                >
                  <p className={`font-bold text-sm mb-1 ${selectedSemester === sem.id ? 'text-white' : 'text-zinc-300'}`}>
                    {sem.title}
                  </p>
                  <p className="text-[11px] text-zinc-500">{sem.dateRange}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="col-span-12 lg:col-span-9 space-y-6">
            
            {/* Main Stats Card */}
            <div className="bg-[#0c0c0e] border border-zinc-900 rounded-xl p-6">
              {/* Semester info banner */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-lg font-bold mb-0.5">{currentSem.title}</h2>
                  <p className="text-zinc-500 text-xs font-medium">{currentSem.dateRange}</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold mb-0">{currentSem.overallAttendance}%</div>
                  <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-tight">Attendance</div>
                </div>
              </div>

              {/* Progress Bar Section */}
              <div className="space-y-2 mb-6">
                <div className="flex justify-between items-end">
                   <span className="text-[12px] font-bold text-zinc-300">Overall Attendance</span>
                   <span className="text-[12px] font-bold text-zinc-400">{currentSem.overallAttendance}%</span>
                </div>
                <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${currentSem.progressColor} rounded-full transition-all duration-1000 ease-out`} 
                    style={{ width: `${currentSem.overallAttendance}%` }}
                  />
                </div>
              </div>

              {/* Grid Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                  <div className="bg-black/40 border border-[#1e1e1e] rounded-lg p-5">
                    <p className="text-[10px] text-zinc-500 font-bold mb-2 uppercase tracking-wide">Total Marked</p>
                    <p className="text-2xl font-bold text-white">{currentSem.totalMarked}</p>
                  </div>
                  <div className="bg-black/40 border border-[#1e1e1e] rounded-lg p-5">
                    <p className="text-[10px] text-zinc-500 font-bold mb-2 uppercase tracking-wide">Present Count</p>
                    <p className="text-2xl font-bold text-emerald-500">{currentSem.presentCount}</p>
                  </div>
                  <div className="bg-black/40 border border-[#1e1e1e] rounded-lg p-5">
                    <p className="text-[10px] text-zinc-500 font-bold mb-2 uppercase tracking-wide">Absent Count</p>
                    <p className="text-2xl font-bold text-rose-500">{currentSem.absentCount}</p>
                  </div>
                  {currentSem.bonusAttendance !== null ? (
                    <div className="bg-black/40 border border-[#1e1e1e] rounded-lg p-5">
                      <p className="text-[10px] text-zinc-500 font-bold mb-2 uppercase tracking-wide">Bonus Attendance</p>
                      <p className="text-2xl font-bold text-emerald-500">{`+${currentSem.bonusAttendance}`}</p>
                    </div>
                  ) : (
                    <div className="bg-black/40 border border-[#1e1e1e] rounded-lg p-5">
                      <p className="text-[10px] text-zinc-500 font-bold mb-2 uppercase tracking-wide">Attendance %</p>
                      <p className="text-2xl font-bold text-sky-500">{currentSem.overallAttendance}%</p>
                    </div>
                  )}
              </div>

              {/* Bonus Attendance Progress Bar */}
              {currentSem.bonusAttendancePct && (
                <div className="mb-8 bg-zinc-900/10 border border-emerald-500/10 rounded-xl p-4">
                  <div className="flex justify-between items-end mb-2">
                    <div>
                      <span className="text-[13px] font-bold text-emerald-500 block">Attendance with Bonus</span>
                      <span className="text-[10px] text-zinc-500 italic">Formula: ((Present + Bonus) x 100) / Total Marked</span>
                    </div>
                    <span className="text-base font-bold text-emerald-500">{currentSem.bonusAttendancePct}%</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 rounded-full transition-all duration-1000 ease-out" 
                      style={{ width: `${currentSem.bonusAttendancePct}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Detailed Breakdown Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Status Breakdown */}
                <div className="space-y-4">
                  <h3 className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">Status Breakdown</h3>
                  <div className="space-y-2">
                    {[
                      { label: 'Present Count', value: currentSem.presentCount, color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
                      { label: 'Absent Count', value: currentSem.absentCount, color: 'text-rose-500', bg: 'bg-rose-500/10', border: 'border-rose-500/20' },
                      { label: 'Leave Days', value: currentSem.leaveDays, color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
                      { label: 'Intern Leave Days', value: currentSem.internLeaveDays, color: 'text-purple-500', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
                      ...(currentSem.bonusAttendance !== null ? [{ label: 'Bonus Attendance', value: currentSem.bonusAttendance, color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' }] : []),
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-1">
                        <span className="text-sm text-zinc-400">{item.label}</span>
                        <div className={`min-w-8 text-center px-1.5 py-0.5 rounded-md font-bold text-[10px] ${item.color} ${item.bg} border ${item.border}`}>
                          {item.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Period Information */}
                <div className="space-y-4">
                  <h3 className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">Period Information</h3>
                  <div className="space-y-3">
                    {[
                      { label: 'Start Date', value: currentSem.startDate },
                      { label: 'End Date', value: currentSem.endDate },
                      { label: 'Duration', value: currentSem.duration },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <span className="text-sm text-zinc-400">{item.label}</span>
                        <span className="text-sm text-zinc-200 font-medium">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Attendance Status Message Banner */}
            <div className="bg-[#0c0c0e] border border-zinc-900 rounded-xl p-6 py-4 flex items-center gap-4">
              <span className={`${currentSem.statusColor} shrink-0`}>
                {currentSem.statusIcon}
              </span>
              <div>
                <h3 className="text-sm font-bold text-white mb-0.5">Attendance Status</h3>
                <p className={`${currentSem.statusColor}/90 text-[13px] font-medium`}>
                  {selectedSemester === 1 ? `✓ ${currentSem.status}` : currentSem.status}
                </p>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
