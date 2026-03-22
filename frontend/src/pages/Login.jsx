import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../store/authSlice';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api/auth` : 'http://localhost:5000/api/auth';

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const endpoint = isRegister ? `${API_URL}/register` : `${API_URL}/login`;
      const { data } = await axios.post(endpoint, { username, password });
      dispatch(setCredentials(data));
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>{isRegister ? 'Create Account' : 'Welcome Back'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Username</label>
            <input 
              type="text" 
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              required 
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
            />
          </div>
          {error && <div className="error-msg">{error}</div>}
          <button type="submit" className="btn" style={{ marginTop: '1rem' }}>
            {isRegister ? 'Sign Up' : 'Log In'}
          </button>
        </form>
        <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem' }}>
          {isRegister ? 'Already have an account? ' : 'Need an account? '}
          <span 
            style={{ color: '#667eea', cursor: 'pointer', fontWeight: '500' }} 
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? 'Log in' : 'Sign up'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
