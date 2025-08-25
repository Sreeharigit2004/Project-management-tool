import React, { useState } from 'react';
import axios from 'axios';
import './Login.css';
import { useNavigate } from 'react-router-dom';


const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

const navigate = useNavigate();


  const [error, setError] = useState('');
  const [token, setToken] = useState('');
  const [role, setRole] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setToken('');
    setRole('');

    try {
      const response = await axios.post('http://localhost:3000/auth/login', formData);
      const { token, role, username } = response.data

      setToken(response.data.token);
      setRole(response.data.role);


      localStorage.setItem('username', username)


      if (role === 'admin') {
        navigate('/admin')
      }else{
        navigate('/user')
      }

    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="email" 
          name="email" 
          placeholder="Email" 
          value={formData.email} 
          onChange={handleChange} 
          required 
        />
        <input 
          type="password" 
          name="password" 
          placeholder="Password" 
          value={formData.password} 
          onChange={handleChange} 
          required 
        />
        <button type="submit">Login</button>
      </form>
      {token && <p style={{ color: 'green' }}>Logged in! Role: {role}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
};

export default Login;
