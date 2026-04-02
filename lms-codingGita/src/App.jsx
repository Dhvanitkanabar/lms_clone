import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Landing from './Pages/Landing';
import Login from './Pages/Login';
import StudentDashboard from './Pages/studentDashboard';
import Attendance from './Pages/Attendance';
import SemesterAttendance from './Pages/SemesterAttendance';
import CalendarPage from './Pages/Calendar';
import Chat from './Pages/Chat';
import Feedback from './Pages/Feedback';
import WeeklyFeedback from './Pages/WeeklyFeedback';
import ApplyLeave from './Pages/ApplyLeave';
import Profile from './Pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />

      {/* Private Routes (All Protected) */}
      <Route element={<ProtectedRoute />}>
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/semester-attendance" element={<SemesterAttendance />} />
        <Route path="/student/calendar" element={<CalendarPage />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/weekly-feedback" element={<WeeklyFeedback />} />
        <Route path="/apply-leave" element={<ApplyLeave />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      {/* Catch-all: Redirect unknown routes to Landing */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;