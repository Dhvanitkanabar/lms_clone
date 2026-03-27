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
      <Route path="/student-dashboard" element={<StudentDashboard />} />
      <Route path="/attendance" element={<Attendance />} />
    </Routes>
  );
}

export default App;