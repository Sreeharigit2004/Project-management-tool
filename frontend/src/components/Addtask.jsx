import React, { useState } from 'react';

const Addtask = ({ onTaskAdded }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:3000/task/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description }),
      });

      if (res.ok) {
        setMessage('✅ Task added successfully!');
        setTitle('');
        setDescription('');
        if (onTaskAdded) onTaskAdded(); // 🔁 Refresh task list in ViewUsers
      } else {
        const errorData = await res.json();
        setMessage(`❌ Error: ${errorData.message || 'Failed to add task'}`);
      }
    } catch (err) {
      setMessage(`❌ Error: ${err.message}`);
    }
  };

  return (
    <div className="addtask-container">
      <form onSubmit={handleSubmit} className="addtask-form">
        <h2>Add New Task</h2>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <button type="submit">Add Task</button>
        {message && <p className="addtask-message">{message}</p>}
      </form>
    </div>
  );
};

export default Addtask;
