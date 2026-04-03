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
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} /> 
        <Route path="/ai" element={<AIBot />} />
        <Route path="/request" element={<RequestPage />} />
        <Route path="/notice" element={<Notice />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/online-attendance" element={<OnlineAttendance />} />
        <Route path="/exams" element={<Exams />} />
        <Route path="/results" element={<Results />} />
        <Route path="/fees" element={<Fees />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/warden" element={<Warden />} />
        <Route path="/university" element={<UniversityDetails />} />
        <Route path="/events" element={<Events />} />
        <Route path="/faculty-list" element={<FacultyList />} />
        <Route path="/placements" element={<Placements />} />
        <Route path="/syllabus" element={<Syllabus />} />
        <Route path="/internship" element={<Internships />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}

export default App;