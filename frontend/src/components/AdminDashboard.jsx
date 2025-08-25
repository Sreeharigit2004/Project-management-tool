import React, { useEffect, useState } from 'react';
import { Link, Routes, Route, useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

import Addtask from './Addtask';
import ViewUsers from './ViewUsers';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await fetch('http://localhost:3000/task/all');
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error('Error fetching tasks:', err.message);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="admin-dashboard">
      <nav className="admin-nav">
        <h2>Track your project</h2>
        <h2>Admin Panel</h2>
        <ul>
          <li><Link to="/admin/add-task">Add Task</Link></li>
          <li><Link to="/admin/view-users">View Users</Link></li>
          <li><Link to="/admin/view-progress">View Progress</Link></li>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </ul>
      </nav>

      <main className="admin-content">
        <h3>Welcome, Admin 👋</h3>
        <p>Select an option from the navigation bar to manage your workspace.</p>

        <Routes>
          <Route path="add-task" element={<Addtask onTaskAdded={fetchTasks} />} />
          <Route path="view-users" element={<ViewUsers tasks={tasks} refreshTasks={fetchTasks} />} />
          <Route path="view-progress" element={<div>View Progress Component</div>} />
        </Routes>
      </main>
    </div>
  );
};

export default AdminDashboard;
