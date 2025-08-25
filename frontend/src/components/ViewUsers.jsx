import React, { useEffect, useState } from 'react';
import './ViewUsers.css';

const ViewUsers = ({ tasks, refreshTasks }) => {
  const [users, setUsers] = useState([]);
  const [selectedTasks, setSelectedTasks] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch('http://localhost:3000/admin/users');
        if (!res.ok) throw new Error('Failed to fetch users');
        const data = await res.json();
        const nonAdminUsers = data.filter(user => user.role !== 'admin');
        setUsers(nonAdminUsers);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Handle task selection
  const handleTaskSelect = (username, taskTitle) => {
    setSelectedTasks(prev => ({ ...prev, [username]: taskTitle }));
  };

  // Assign task using username and task title
  // ✅ Corrected assignment payload
const handleAssignTask = async (username) => {
  const taskTitle = selectedTasks[username];
  if (!taskTitle) return alert('Please select a task');

  try {
    const res = await fetch('http://localhost:3000/task/assign-by-name', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, title: taskTitle }) // 👈 FIXED HERE
    });

    const result = await res.json();
    if (!res.ok) throw new Error(result.error || 'Assignment failed');
    alert('✅ Task assigned successfully');
    if (refreshTasks) refreshTasks();
  } catch (err) {
    alert(`❌ ${err.message}`);
  }
};


  return (
    <div className="view-users-container">
      <h2>All Registered Users</h2>
      {loading ? (
        <p>Loading users...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : (
        <table className="users-table">
          <thead>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Created At</th>
              <th>Assign Task</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user._id}>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td>
                  <select
                    value={selectedTasks[user.username] || ''}
                    onChange={(e) => handleTaskSelect(user.username, e.target.value)}
                  >
                    <option value="">Select Task</option>
                    {tasks.length > 0 ? (
                      tasks.map(task => (
                        <option key={task._id} value={task.title}>
                          {task.title}
                        </option>
                      ))
                    ) : (
                      <option disabled>No tasks available</option>
                    )}
                  </select>
                </td>
                <td>
                  <button onClick={() => handleAssignTask(user.username)}>Assign</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ViewUsers;
