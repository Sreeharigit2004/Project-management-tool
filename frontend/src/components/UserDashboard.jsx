import React from 'react';
import { Link, Routes, Route, useNavigate } from 'react-router-dom';
import './UserDashboard.css';

import MyTasks from './MyTasks'; // ✅ Import the actual component
// You can later create and import SubmitProgress and Profile components too

const UserDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="user-dashboard">
      <nav className="user-nav">
        <h2>Track your project</h2>
        <h2>User Panel</h2>
        <ul>
          <li><Link to="/user/my-tasks">My Tasks</Link></li>
          <li><Link to="/user/submit-progress">Submit Progress</Link></li>
          <li><Link to="/user/profile">Profile</Link></li>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </ul>
      </nav>

      <main className="user-content">
        <h3>Welcome to your dashboard 👋</h3>
        <p>Use the navigation to manage your tasks and stay connected.</p>

        <Routes>
          <Route path="my-tasks" element={<MyTasks />} />
          <Route path="submit-progress" element={<div>Submit Progress Component</div>} />
          <Route path="profile" element={<div>Profile Component</div>} />
        </Routes>
      </main>
    </div>
  );
};

export default UserDashboard;
