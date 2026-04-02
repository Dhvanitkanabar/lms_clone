import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';

export default function CalendarPage() {
  // 1. State for Date and Selection
  const [date, setDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(new Date().getDate());

  // 2. Navigation Functions
  const changeMonth = (dir) => {
    const newDate = new Date(date);
    newDate.setMonth(date.getMonth() + dir);
    setDate(newDate);
  };

  const goToday = () => {
    const today = new Date();
    setDate(today);
    setSelectedDay(today.getDate());
  };

  // 3. Calendar Logic
  const monthName = date.toLocaleString('default', { month: 'long', year: 'numeric' });
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);
  while (days.length % 7 !== 0) days.push(null);

  const formatDate = (day) => {
    if (!day) return "";
    return `${String(day).padStart(2, "0")}/${String(month + 1).padStart(2, "0")}/${year}`;
  };

  // 4. Categories & Legend
  const legendItems = [
    { label: "Assignment", color: "bg-blue-600" },
    { label: "holiday", color: "bg-rose-500" },
    { label: "exam", color: "bg-red-500" },
    { label: "class test", color: "bg-orange-500" },
    { label: "result announcement", color: "bg-violet-500" },
    { label: "orientation", color: "bg-cyan-500" },
    { label: "convocation", color: "bg-pink-500" },
    { label: "Personal reasons", color: "bg-amber-500" },
    { label: "Festival celebration", color: "bg-orange-600" },
    { label: "Hackathon participation", color: "bg-cyan-500" },
    { label: "College events (seminars, workshops, competitions, etc.)", color: "bg-blue-600" },
    { label: "Sick leave / medical reasons", color: "bg-red-500" },
    { label: "Placement drives", color: "bg-green-500" },
    { label: "Company work (official tasks or visits)", color: "bg-indigo-500" },
    { label: "Interviews", color: "bg-teal-500" },
    { label: "Family functions", color: "bg-pink-500" },
    { label: "Emergency situations", color: "bg-rose-500" },
    { label: "Travel-related reasons", color: "bg-sky-500" },
    { label: "Duty leave", color: "bg-purple-600" },
    { label: "Others", color: "bg-gray-500" },
  ];

  const isToday = (day) => {
    const today = new Date();
    return day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-purple-500/30">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-4xl font-bold mb-10 tracking-tight">Calendar</h1>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Main Calendar Section */}
          <div className="flex-1 bg-[#0a0a0a] rounded-2xl border border-gray-800/60 p-8 shadow-2xl w-full">
            <div className="flex items-center justify-between mb-10">
              <div className="flex gap-2">
                <button onClick={() => changeMonth(-1)} className="p-2 bg-[#1a1a1a] hover:bg-gray-800 rounded-lg border border-gray-800 transition-all text-gray-400 hover:text-white">
                  <ChevronLeft size={20} />
                </button>
                <button onClick={goToday} className="px-4 py-2 text-sm font-bold bg-[#1a1a1a] hover:bg-gray-800 rounded-lg border border-gray-800 transition-all text-gray-400 hover:text-white">
                  Today
                </button>
              </div>
              <h2 className="text-xl font-bold tracking-tight text-gray-100">{monthName}</h2>
              <button onClick={() => changeMonth(1)} className="p-2 bg-[#1a1a1a] hover:bg-gray-800 rounded-lg border border-gray-800 transition-all text-gray-400 hover:text-white">
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Legend */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-6 mb-12 text-[13px] text-gray-400">
              {legendItems.map((cat, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${cat.color} shadow-sm`}></span>
                  <span className="leading-tight capitalize">{cat.label}</span>
                </div>
              ))}
            </div>

            {/* Days Heading */}
            <div className="grid grid-cols-7 mb-6 border-b border-gray-900 pb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-xs font-bold text-gray-600 text-center uppercase tracking-widest">{day}</div>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-3">
              {days.map((day, idx) => (
                <div 
                  key={idx} 
                  onClick={() => day && setSelectedDay(day)}
                  className={`h-24 border rounded-xl p-3 text-sm font-semibold transition-all cursor-pointer group flex flex-col justify-between
                    ${!day ? 'border-transparent cursor-default' : 'border-gray-800/40 hover:bg-[#111] hover:border-gray-600'}
                    ${day === selectedDay ? 'border-blue-500 bg-blue-500/5 ring-1 ring-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.1)]' : 'text-gray-500 hover:text-gray-300'}
                  `}
                >
                  <div className="flex justify-between items-start">
                    <span className={`
                      ${day === selectedDay ? 'text-white' : 'group-hover:text-white transition-colors'}
                      ${day && isToday(day) ? 'bg-purple-600 text-white w-6 h-6 flex items-center justify-center rounded-full -mt-0.5 -ml-0.5' : ''}
                    `}>
                      {day}
                    </span>
                  </div>
                  {day && (
                    <div className="flex gap-1 overflow-hidden h-1">
                      {/* Placeholder for event dots if needed */}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar Section */}
          <div className="w-full lg:w-96 bg-[#0a0a0a] rounded-2xl border border-gray-800 border-opacity-60 p-8 shadow-2xl h-fit shrink-0">
            <h2 className="text-2xl font-bold mb-10 tracking-tight border-b border-gray-900 pb-6">
              {formatDate(selectedDay)}
            </h2>
            
            <div className="space-y-10">
              <section>
                <h3 className="text-gray-100 text-[15px] font-bold mb-4 tracking-wide">Events</h3>
                <p className="text-gray-600 text-sm font-medium">No events.</p>
              </section>

              <section>
                <h3 className="text-gray-100 text-[15px] font-bold mb-4 tracking-wide">Leaves</h3>
                <p className="text-gray-600 text-sm font-medium">No leaves.</p>
              </section>

              <section>
                <h3 className="text-gray-100 text-[15px] font-bold mb-4 tracking-wide">Attendance</h3>
                <div className="space-y-4">
                  <h4 className="text-gray-500 text-[11px] font-bold uppercase tracking-[0.2em]">Subject entries:</h4>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500 shrink-0 mt-1 shadow-[0_0_10px_rgba(34,197,94,0.3)]"></span>
                      <p className="text-[13px] text-gray-300 leading-relaxed font-medium">
                        NoSQL Database(MongoDB/Redis) — <span className="text-gray-500 italic font-normal">present</span>
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500 shrink-0 mt-1 shadow-[0_0_10px_rgba(34,197,94,0.3)]"></span>
                      <p className="text-[13px] text-gray-300 leading-relaxed font-medium">
                        NodeJS — <span className="text-gray-500 italic font-normal">present</span>
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-gray-100 text-[15px] font-bold mb-4 tracking-wide">Assignments</h3>
                <p className="text-gray-600 text-sm font-medium">None due.</p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


