import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { 
  Camera, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  Github, 
  Linkedin, 
  Twitter, 
  Youtube, 
  GraduationCap, 
  User, 
  BookOpen, 
  Calendar, 
  Award,
  Link as LinkIcon,
  X
} from 'lucide-react';

export default function Profile() {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [user, setUser] = useState({
    name: "DHVANIT ASHISHBHAI KANABAR",
    role: "Student",
    university: "SUxCG 702",
    uid: "108616",
    avatar: "https://res.cloudinary.com/dpfd095bf/image/upload/v1775022519/profile_photo_h7rgy9.jpg",
    email: "dhvanitkanabar@gmail.com",
    mobile: "6862972193",
    enrollmentNo: "—",
    course: "—",
    branch: "—",
    semester: "—",
    gender: "—",
    alternateEmail: "dhvanitkanabar@gmail.com",
    alternatePhone: "—",
    guardian: "—",
    parentMobile: "9825341830",
    address: "—",
    portfolio: "https://portfolio-tau-lime-65.vercel.app/",
    resume: "—",
    github: "https://github.com/Dhvanitkanabar",
    linkedin: "—",
    twitter: "—",
    youtube: "https://www.youtube.com/@Dhvanit_1207",
    dob: "—",
    admissionYear: "—",
    currentYear: "—",
    section: "—",
    subjects: "SU11, SU12, SU13, SU14, SU15, SU16, SU0208, SU0207, SU0201, SU0...",
    mentors: "Reena",
  });

  const InfoCard = ({ label, value, isLink = false }) => (
    <div className="bg-[#141414] border border-[#222] rounded-xl px-3 py-2.5 flex flex-col gap-1 hover:border-[#333] transition-colors shadow-sm">
      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.1em]">{label}</span>
      {isLink && value && value !== "—" ? (
        <a 
          href={value.startsWith('http') ? value : `mailto:${value}`} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-sm font-bold text-blue-500 hover:text-blue-400 truncate break-all outline-none transition-colors"
        >
          {value}
        </a>
      ) : (
        <span className={`text-sm font-bold ${!value || value === "—" ? "text-zinc-600" : "text-white"} truncate`}>
          {value || "—"}
        </span>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-blue-500/30">
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-6 py-10 transition-all duration-500">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div className="space-y-1">
            <h1 className="text-3xl font-black tracking-tight text-white">Profile</h1>
            <p className="text-zinc-500 font-medium text-sm">View and update your personal information</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-blue-900/10 active:scale-95 border-none cursor-pointer">
              Reset Password
            </button>
            <button 
              onClick={() => setIsEditModalOpen(true)}
              className="bg-[#1e1e1e] hover:bg-[#2a2a2a] text-zinc-300 px-5 py-2.5 rounded-xl text-sm font-bold transition-all border-none cursor-pointer active:scale-95"
            >
              Edit
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Profile Card */}
          <div className="lg:col-span-4 h-fit">
            <div className="bg-[#111111] border border-[#222] rounded-xl p-10 flex flex-col items-center text-center">
              <div className="mb-6 relative">
                <img 
                  src="https://res.cloudinary.com/dpfd095bf/image/upload/v1775022519/profile_photo_h7rgy9.jpg" 
                  alt="Profile" 
                  className="w-32 h-32 rounded-full bg-[#1e1e1e] object-cover"
                />
              </div>

              <h2 className="text-[20px] font-black text-white mb-1 uppercase tracking-tight leading-tight">{user.name}</h2>
              <p className="text-zinc-500 font-bold text-sm mb-0.5">{user.role}</p>
              <p className="text-zinc-500 font-medium text-[11px] mb-8 uppercase tracking-widest">{user.university} • {user.uid}</p>

              <div className="flex gap-2 w-full">
                <button 
                  onClick={() => setIsEditModalOpen(true)}
                  className="flex-1 bg-[#1e1e1e] hover:bg-[#252525] text-white py-2 px-3 rounded-lg text-xs font-bold transition-all border-none cursor-pointer"
                >
                  Edit Profile
                </button>
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg text-xs font-bold transition-all border-none cursor-pointer">
                  Reset Password
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Information Grid */}
          <div className="lg:col-span-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
               <InfoCard label="Enrollment Number" value={user.enrollmentNo} />
               <InfoCard label="Course" value={user.course} />
               <InfoCard label="Branch" value={user.branch} />
               <InfoCard label="Semester" value={user.semester} />
               <InfoCard label="Gender" value={user.gender} />
               <InfoCard label="Alternate Email" value={user.alternateEmail} isLink={true}  />
               <InfoCard label="Alternate Phone" value={user.alternatePhone} />
               <InfoCard label="Guardian" value={user.guardian} />
            </div>
          </div>
        </div>

        {/* Contact & Links Section */}
        <div className="mt-8 bg-[#111111] border border-[#222] rounded-xl p-8">
          <h3 className="text-[17px] font-bold text-white mb-6">Contact & Links</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoCard label="MOBILE" value={user.mobile} />
            <InfoCard label="PARENT MOBILE" value={user.parentMobile} />
            <InfoCard label="UNIVERSITY EMAIL" value={user.email} isLink={true} />
            <InfoCard label="CURRENT EMAIL" value={user.email} isLink={true} />
            <InfoCard label="ADDRESS" value={user.address} />
            <InfoCard label="PORTFOLIO" value={user.portfolio} isLink={true} />
            <InfoCard label="RESUME" value={user.resume} isLink={true} />
            <InfoCard label="GITHUB" value={user.github} isLink={true} />
            <InfoCard label="LINKEDIN" value={user.linkedin} isLink={true} />
            <InfoCard label="TWITTER" value={user.twitter} isLink={true} />
            <div className="md:col-span-1">
              <InfoCard label="YOUTUBE" value={user.youtube} isLink={true} />
            </div>
          </div>
        </div>

        {/* Academics Section */}
        <div className="mt-8 mb-10 bg-[#111111] border border-[#222] rounded-xl p-8">
          <h3 className="text-[17px] font-bold text-white mb-6">Academics</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoCard label="UNIVERSITY" value={user.university} />
            <InfoCard label="UNIVERSITY UID" value={user.uid} />
            <InfoCard label="DATE OF BIRTH" value={user.dob} />
            <InfoCard label="ADMISSION YEAR" value={user.admissionYear} />
            <InfoCard label="CURRENT YEAR" value={user.currentYear} />
            <InfoCard label="SECTION" value={user.section} />
            <InfoCard label="SUBJECTS" value={user.subjects} />
            <InfoCard label="MENTORS" value={user.mentors} />
          </div>
        </div>
      </main>

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsEditModalOpen(false)} />
          <div className="relative bg-[#111111] border border-[#222] w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#222]">
              <h2 className="text-xl font-bold text-white">Edit Profile</h2>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="text-zinc-500 hover:text-white transition-colors bg-transparent border-none cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-8 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Avatar URL</label>
                    <input 
                      type="text" 
                      defaultValue={user.avatar}
                      className="w-full bg-[#1e1e1e] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                      placeholder="Paste image URL"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Current Email</label>
                    <input 
                      type="email" 
                      defaultValue={user.email}
                      className="w-full bg-[#1e1e1e] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                      placeholder="dhvanitkanabar@gmail.com"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Portfolio Link</label>
                    <input 
                      type="text" 
                      defaultValue={user.portfolio}
                      className="w-full bg-[#1e1e1e] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                      placeholder="https://..."
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Github Link</label>
                    <input 
                      type="text" 
                      defaultValue={user.github}
                      className="w-full bg-[#1e1e1e] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                      placeholder="https://github.com/..."
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Twitter Link</label>
                    <input 
                      type="text" 
                      defaultValue={user.twitter}
                      className="w-full bg-[#1e1e1e] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                      placeholder="https://x.com/..."
                    />
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Address</label>
                    <input 
                      type="text" 
                      defaultValue={user.address}
                      className="w-full bg-[#1e1e1e] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                      placeholder="Your address"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Parent Mobile (Optional)</label>
                    <input 
                      type="text" 
                      defaultValue={user.parentMobile}
                      className="w-full bg-[#1e1e1e] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                      placeholder="9825341830"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Resume Link</label>
                    <input 
                      type="text" 
                      defaultValue={user.resume}
                      className="w-full bg-[#1e1e1e] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                      placeholder="https://..."
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">LinkedIn Link</label>
                    <input 
                      type="text" 
                      defaultValue={user.linkedin}
                      className="w-full bg-[#1e1e1e] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                      placeholder="https://linkedin.com/in/..."
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">YouTube Link</label>
                    <input 
                      type="text" 
                      defaultValue={user.youtube}
                      className="w-full bg-[#1e1e1e] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                      placeholder="https://www.youtube.com/..."
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 p-6 border-t border-[#222] bg-[#0d0d0d]">
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-[#1e1e1e] hover:bg-[#2a2a2a] transition-all border-none cursor-pointer"
              >
                Cancel
              </button>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="px-8 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-900/20 active:scale-95 transition-all border-none cursor-pointer"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer Spacer */}
      <div className="h-20" />
    </div>
  );
}
