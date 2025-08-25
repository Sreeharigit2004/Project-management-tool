// src/components/MyTasks.jsx
import React, { useEffect, useState } from 'react';

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const username = localStorage.getItem('username'); // assuming it's stored on login

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await fetch(`http://localhost:3000/task/user/${username}`);
        const data = await res.json();
        setTasks(data);
      } catch (err) {
        console.error('Error fetching tasks:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [username]);

  return (
    <div className="my-tasks">
      <h3>My Assigned Tasks</h3>
      {loading ? (
        <p>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p>No tasks assigned yet.</p>
      ) : (
        <ul className="task-list">
          {tasks.map(task => (
            <li key={task._id} className="task-item">
              <h4>{task.title}</h4>
              <p>{task.description}</p>
              <p>Status: <strong>{task.status}</strong></p>
              <p>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyTasks;
