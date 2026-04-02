import React, { useState } from 'react';
import { Menu, X, Settings, ChevronDown } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("coding_gita_user");
    navigate("/login");
  };

  // Defined links in an array for cleaner mapping
  const navLinks = [
    { name: 'Dashboard', path: '/student-dashboard' },
    { name: 'Attendance', path: '/attendance' },
    { name: 'Calendar', path: '/student/calendar' },
    { name: 'Chat', path: '/chat' },
  ];

  const moreOptions = [
    { name: 'Semester Attendance', path: '/semester-attendance' },
    { name: 'Feedback', path: '/feedback' },
    { name: 'Weekly Subject Feedback', path: '/weekly-feedback' },
    { name: 'Apply Leave', path: '/apply-leave' },
  ];

  // Helper to get classes 
  const getNavClass = (path, isMobile = false) => {
    const active = location.pathname === path;
    const base = "px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer border-none outline-none focus:outline-none flex items-center justify-center";
    const mobileExtra = isMobile ? " w-full text-left py-4 px-6 flex justify-start" : "";
    
    const statusClasses = active
      ? " bg-[#1e1e1e] text-white shadow-sm"
      : " text-zinc-400 hover:text-white bg-transparent hover:bg-zinc-900/40";

    return base + " " + statusClasses + mobileExtra;
  };

  return (
    <nav className="bg-black border-none sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          {/* Left Side: Logo */}
          <div className="flex items-center gap-8">
            <div 
              className="flex items-center gap-3 cursor-pointer group" 
              onClick={() => navigate("/student-dashboard")}
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#4f46e5] to-[#7c3aed] flex items-center justify-center text-[11px] font-black text-white shadow-lg group-hover:scale-110 transition-transform">
                DA
              </div>
              <span className="text-white font-bold text-sm tracking-tight group-hover:text-gray-200 transition-colors">
                Student
              </span>
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.path}
                   onClick={() => navigate(link.path)}
                  className={getNavClass(link.path)}
                >
                  {link.name}
                </button>
              ))}

              {/* More dropdown - Hover enabled */}
              <div className="relative group py-2">
                <button
                  className="flex items-center gap-1.5 px-4 py-2 text-sm font-bold transition-all border-none cursor-pointer outline-none rounded-xl text-zinc-400 group-hover:text-white group-hover:bg-zinc-900/40"
                >
                  More <ChevronDown size={14} className="transition-transform duration-200 group-hover:rotate-180" />
                </button>
                
                {/* Dropdown Container */}
                <div className="absolute top-full left-0 pt-2 invisible group-hover:visible z-50">
                   <div className="bg-[#121212] border border-zinc-900 rounded-2xl p-1.5 min-w-56 shadow-[0_10px_40px_rgba(0,0,0,0.6)] group-hover:block transition-all duration-150">
                    {moreOptions.map((option) => (
                      <button
                        key={option.path}
                        onClick={() => navigate(option.path)}
                        className="block w-full text-left px-4 py-3 text-sm font-bold text-zinc-400 hover:text-white hover:bg-[#1e1e1e] rounded-xl cursor-pointer bg-transparent border-none transition-colors"
                      >
                        {option.name}
                      </button>
                    ))}
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Settings Dropdown + Hamburger */}
          <div className="flex items-center gap-4">
            <div className="relative group py-2">
              <button className="bg-transparent border-none outline-none cursor-pointer flex items-center justify-center text-zinc-500 group-hover:text-white transition-all">
                <Settings size={20} className="group-hover:rotate-90 transition-transform duration-500" />
              </button>

              {/* Profile Dropdown Container */}
              <div className="absolute top-full right-0 pt-2 invisible group-hover:visible z-50">
                <div className="bg-[#18181b] border border-zinc-900 rounded-2xl p-0 overflow-hidden min-w-[280px] shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
                  {/* User Header */}
                  <div className="p-5 flex items-center gap-4">
                    <img 
                      src="https://res.cloudinary.com/dpfd095bf/image/upload/v1775022519/profile_photo_h7rgy9.jpg" 
                      alt="User" 
                      className="w-14 h-14 rounded-full bg-zinc-800 object-cover border border-zinc-700 shadow-lg"
                    />
                    <div className="w-full">
                      <p className="text-sm font-bold text-white line-clamp-1 uppercase">DHVANIT ASHISHBHAI KANABAR</p>
                      <p className="text-[11px] text-zinc-500 font-medium">Student UID: 108616</p>
                    </div>
                  </div>

                  <div className="h-px bg-zinc-800/60" />

                  <div className="p-2 space-y-1">
                    <button 
                      onClick={() => navigate("/profile")}
                      className="w-full text-left px-4 py-3 text-sm font-bold text-zinc-200 hover:text-white hover:bg-[#1e1e1e] rounded-xl transition-all border-none bg-transparent cursor-pointer"
                    >
                      View Profile
                    </button>
                    <button 
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 text-sm font-bold text-rose-500 hover:text-rose-400 hover:bg-[#1e1e1e] rounded-xl transition-all border-none bg-transparent cursor-pointer"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-gray-400 hover:text-white bg-transparent border-none cursor-pointer flex items-center outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-95 backdrop-blur-xl z-50 overflow-y-auto">
          <div className="bg-zinc-950 min-h-full p-6 pt-10">
            <div className="flex justify-between items-center mb-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#4f46e5] to-[#7c3aed] flex items-center justify-center text-xs font-black text-white shadow-lg">DA</div>
                <span className="text-white font-bold text-lg">Student</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white bg-transparent border-none cursor-pointer">
                <X size={28} />
              </button>
            </div>
            
            <div className="flex flex-col gap-2">
              <div className="text-xs font-bold text-zinc-500 uppercase tracking-wider px-6 mb-2">Main Menu</div>
              {navLinks.map((link) => (
                <button 
                  key={link.path}
                  onClick={() => { navigate(link.path); setIsOpen(false); }} 
                  className={getNavClass(link.path, true)}
                >
                  {link.name}
                </button>
              ))}
              
              <hr className="border-zinc-800 border-opacity-50 my-6" />
              
              <div className="text-xs font-bold text-zinc-500 uppercase tracking-wider px-6 mb-2">More Options</div>
              {moreOptions.map((option) => (
                <button 
                  key={option.path}
                  onClick={() => { navigate(option.path); setIsOpen(false); }} 
                  className={getNavClass(option.path, true)}
                >
                  {option.name}
                </button>
              ))}

              <hr className="border-zinc-800 border-opacity-50 my-6" />
              
              <button onClick={handleLogout} className="text-left py-4 px-6 text-base font-bold text-red-500 bg-transparent border-none cursor-pointer w-full">
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
