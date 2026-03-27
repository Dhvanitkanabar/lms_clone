import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Landing from './Pages/Landing';
import Login from './Pages/Login';
import StudentDashboard from './Pages/studentDashboard';
import Attendance from './Pages/Attendance';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/student" element={<StudentDashboard />} />
      <Route path="/student/attendance" element={<Attendance />} />
      <Route path="/student/calendar" element={<Attendance />} /> {/* Placeholder if missing */}
      <Route path="/student/chat" element={<Attendance />} /> {/* Placeholder if missing */}
    </Routes>
  );
}

export default App;