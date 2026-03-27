import React, { useState } from 'react';
import { Menu, X, Settings } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const navLinks = [
  { label: "Dashboard",  path: "/student-dashboard" },
  { label: "Attendance", path: "/attendance" },
  { label: "Calendar",   path: "/calendar" },
  { label: "Chat",       path: "/chat" },
];

const moreLinks = [
  { label: "Semester Attendance",     path: "/semester-attendance" },
  { label: "Feedback",                path: "/feedback" },
  { label: "Weekly Subject Feedback", path: "/weekly-feedback" },
  { label: "Apply Leave",             path: "/apply-leave" },
];

export default function Navbar() {
  const [isOpen,   setIsOpen]   = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const navigate  = useNavigate();
  const location  = useLocation();

  const isActive = (path) => {
    return location.pathname === path
      ? "px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer bg-[#1f1f1f] text-white"
      : "px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer text-gray-400 hover:text-white bg-transparent border-none";
  };

  return (
    <nav className="bg-[#080808] border-b border-[#1f1f1f] sticky top-0 z-50">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex items-center justify-between h-14">

          {/* Left Side: Logo + Links */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-[11px] font-extrabold text-white">
                DA
              </div>
              <span className="text-white font-bold text-sm">Student</span>
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1">
              <div
                onClick={() => navigate("/student-dashboard")}
                className={isActive("/student-dashboard")}
              >
                Dashboard
              </div>

              <div
                onClick={() => navigate("/attendance")}
                className={isActive("/attendance")}
              >
                Attendance
              </div>

              <div
                onClick={() => navigate("/attendance")}
                className={isActive("/calendar-placeholder")}
              >
                Calendar
              </div>

              <div
                onClick={() => navigate("/attendance")}
                className={isActive("/chat-placeholder")}
              >
                Chat
              </div>

              {/* More dropdown */}
              <div className="relative group">
                <button
                  onClick={() => setMoreOpen(!moreOpen)}
                  className="flex items-center gap-1 px-3 py-1.5 text-sm font-semibold text-gray-400 hover:text-white bg-transparent border-none cursor-pointer"
                >
                  More <span className="text-xs">▾</span>
                </button>
                {moreOpen && (
                  <div className="absolute top-[110%] left-0 bg-[#111111] border border-[#222] rounded-xl p-1.5 min-w-[200px] z-50 shadow-xl">
                    <div
                      onClick={() => { navigate("/attendance"); setMoreOpen(false); }}
                      className="block w-full text-left px-3.5 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-[#1a1a1a] rounded-lg cursor-pointer bg-transparent border-none"
                    >
                      Semester Attendance
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Settings + Hamburger (Only mobile) */}
          <div className="flex items-center gap-3">
            <Settings size={18} className="text-gray-400 cursor-pointer hover:text-white transition-colors" />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-gray-400 hover:text-white bg-transparent border-none cursor-pointer flex items-center"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50">
          <div className="bg-[#121212] border-b border-[#1f1f1f] p-4">
            <div className="flex justify-between items-center mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-[11px] font-extrabold text-white">DA</div>
                <span className="text-white font-bold text-sm">Student</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 bg-transparent border-none cursor-pointer"><X size={22} /></button>
            </div>
            <div className="flex flex-col gap-1">
              <div onClick={() => { navigate("/student-dashboard"); setIsOpen(false); }} className={isActive("/student-dashboard")}>Dashboard</div>
              <div onClick={() => { navigate("/attendance"); setIsOpen(false); }} className={isActive("/attendance")}>Attendance</div>
              <hr className="border-[#1f1f1f] my-2" />
              <button className="text-left px-4 py-3 text-sm text-red-400 bg-transparent border-none cursor-pointer">Logout</button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}