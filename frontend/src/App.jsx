import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/login';
import Signup from './pages/signup';
import Dashboard from './pages/Dashboard';
import AIBot from './pages/AI';
import RequestPage from './pages/Request';
import Notice from './pages/Notice';
import Attendance from './pages/Attendance';
import OnlineAttendance from './pages/OnlineAttendance';
import Exams from './pages/Exams';
import Results from './pages/Results';
import Fees from './pages/Fees';
import Feedback from './pages/Feedback';
import Warden from './pages/Warden';
import UniversityDetails from './pages/UniversityDetails';
import Events from './pages/Events';
import FacultyList from './pages/FacultyList';
import Placements from './pages/placements';
import Syllabus from './pages/syllabus';
import Internships from './pages/Internship';
import Admin from './pages/Admin';
import Profile from './pages/profile';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Protected Routes */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} /> 
        <Route path="/ai" element={<ProtectedRoute><AIBot /></ProtectedRoute>} />
        <Route path="/request" element={<ProtectedRoute><RequestPage /></ProtectedRoute>} />
        <Route path="/notice" element={<ProtectedRoute><Notice /></ProtectedRoute>} />
        <Route path="/attendance" element={<ProtectedRoute><Attendance /></ProtectedRoute>} />
        <Route path="/online-attendance" element={<ProtectedRoute><OnlineAttendance /></ProtectedRoute>} />
        <Route path="/exams" element={<ProtectedRoute><Exams /></ProtectedRoute>} />
        <Route path="/results" element={<ProtectedRoute><Results /></ProtectedRoute>} />
        <Route path="/fees" element={<ProtectedRoute><Fees /></ProtectedRoute>} />
        <Route path="/feedback" element={<ProtectedRoute><Feedback /></ProtectedRoute>} />
        <Route path="/warden" element={<ProtectedRoute><Warden /></ProtectedRoute>} />
        <Route path="/university" element={<ProtectedRoute><UniversityDetails /></ProtectedRoute>} />
        <Route path="/events" element={<ProtectedRoute><Events /></ProtectedRoute>} />
        <Route path="/faculty-list" element={<ProtectedRoute><FacultyList /></ProtectedRoute>} />
        <Route path="/placements" element={<ProtectedRoute><Placements /></ProtectedRoute>} />
        <Route path="/syllabus" element={<ProtectedRoute><Syllabus /></ProtectedRoute>} />
        <Route path="/internship" element={<ProtectedRoute><Internships /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;