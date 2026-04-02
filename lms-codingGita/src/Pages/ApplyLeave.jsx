import React from 'react';
import Navbar from '../components/Navbar';
import { Plus, Clock, CheckCircle, XCircle, FileText, Calendar } from 'lucide-react';

export default function ApplyLeave() {
  const stats = [
    { label: 'Total Applications', value: 6, color: 'text-white' },
    { label: 'Pending Review', value: 0, color: 'text-amber-500' },
    { label: 'Approved', value: 5, color: 'text-emerald-500' },
    { label: 'Rejected', value: 1, color: 'text-rose-500' },
  ];

  const leaveRequests = [
    {
      type: 'Duty leave',
      appliedOn: '11/03/2026',
      status: 'approved',
      dateRange: '13/03/2026 - 17/03/2026',
      timeRange: '11:15 - 12:00',
      duration: '5 days',
      credits: '0 credits',
      remark: 'Sangam University Hackathon offline',
      teacherFeedback: 'Duty leave will be provided for the 13th, 14th, 15th, and 16th.'
    },
    {
      type: 'Hackathon participation',
      appliedOn: '19/02/2026',
      status: 'approved',
      dateRange: '20/02/2026 - 21/02/2026',
      timeRange: '07:00 - 18:00',
      duration: '2 days',
      credits: '0 credits',
      remark: null,
      teacherFeedback: null
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-indigo-500/30">
      <Navbar />

      <main className="max-w-[1400px] mx-auto px-6 py-8">
        {/* Header Section */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-1">Apply for Leave</h1>
          <p className="text-zinc-500 text-sm font-medium">Submit your leave application and track your requests</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <div key={i} className="bg-[#0c0c0e] border border-zinc-900 rounded-xl p-5">
              <p className={`text-2xl font-bold mb-1 ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-zinc-500 font-bold tracking-tight uppercase">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-6 items-start">
          
          {/* Left Column - New Leave Application Form */}
          <div className="col-span-12 lg:col-span-6 bg-[#0c0c0e] border border-zinc-900 rounded-2xl p-8">
             <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-zinc-400">
                  <Plus size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-bold">New Leave Application</h2>
                  <p className="text-[11px] text-zinc-500 font-medium">Fill out the form to submit your leave request</p>
                </div>
             </div>

             <div className="space-y-6">
                <div>
                   <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-2">Leave Category</label>
                   <select className="w-full bg-[#0a0a0c] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-300 focus:outline-none focus:border-zinc-700 appearance-none">
                      <option>Select category</option>
                      <option>Duty leave</option>
                      <option>Medical leave</option>
                      <option>Personal leave</option>
                   </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-2">From Date</label>
                    <input type="text" placeholder="dd-mm-yyyy" className="w-full bg-[#0a0a0c] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-300 focus:outline-none focus:border-zinc-700" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-2">To Date</label>
                    <input type="text" placeholder="dd-mm-yyyy" className="w-full bg-[#0a0a0c] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-300 focus:outline-none focus:border-zinc-700" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-2">Leave Time</label>
                    <input type="text" placeholder="--:--" className="w-full bg-[#0a0a0c] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-300 focus:outline-none focus:border-zinc-700" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-2">Return Time</label>
                    <input type="text" placeholder="--:--" className="w-full bg-[#0a0a0c] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-300 focus:outline-none focus:border-zinc-700" />
                  </div>
                </div>

                <div>
                   <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-2">Additional Remarks (Optional)</label>
                   <textarea placeholder="Any additional information for your mentor or admin" className="w-full bg-[#0a0a0c] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-300 focus:outline-none focus:border-zinc-700 h-32 resize-none" />
                </div>

                <button className="w-full bg-[#2563eb] hover:bg-blue-600 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-blue-500/10 border-none cursor-pointer">
                  Submit Application
                </button>
             </div>
          </div>

          {/* Right Column - My Leave Requests List */}
          <div className="col-span-12 lg:col-span-6 bg-[#0c0c0e] border border-zinc-900 rounded-2xl p-8">
            <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-zinc-400">
                  <FileText size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-bold">My Leave Requests</h2>
                  <p className="text-[11px] text-zinc-500 font-medium">Track the status of your applications</p>
                </div>
            </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 scrollbar-hide">
              {leaveRequests.map((req, i) => (
                <div key={i} className="bg-[#0a0a0c] border border-zinc-800/50 rounded-2xl p-6 relative group overflow-hidden transition-all hover:border-zinc-700">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-zinc-900/50 flex items-center justify-center text-zinc-400">
                        <FileText size={14} />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-zinc-200">{req.type}</h3>
                        <p className="text-[10px] text-zinc-500 font-medium">Applied on {req.appliedOn}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg">
                      <CheckCircle size={10} className="text-emerald-500" />
                      <span className="text-[10px] font-bold text-emerald-500 lowercase">{req.status}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-zinc-400 text-xs font-medium mb-6">
                    <div className="flex items-center gap-2">
                       <Calendar size={12} className="text-zinc-600" />
                       {req.dateRange}
                    </div>
                    <div className="flex items-center gap-2">
                       <Clock size={12} className="text-zinc-600" />
                       {req.timeRange}
                    </div>
                    <div className="flex items-center gap-2">
                       <Clock size={12} className="text-zinc-600" />
                       {req.duration}
                    </div>
                    <div className="flex items-center gap-2">
                       <CheckCircle size={12} className="text-zinc-600" />
                       {req.credits}
                    </div>
                  </div>

                  {req.remark && (
                    <div className="bg-zinc-950/50 rounded-xl p-4 border border-zinc-900/50">
                       <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Remark:</p>
                       <p className="text-xs text-zinc-300 leading-relaxed mb-4">{req.remark}</p>
                       
                       {req.teacherFeedback && (
                         <div className="pt-4 border-t border-zinc-900/50">
                           <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Teacher Feedback:</p>
                           <p className="text-xs text-zinc-300 leading-relaxed italic">{req.teacherFeedback}</p>
                         </div>
                       )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
