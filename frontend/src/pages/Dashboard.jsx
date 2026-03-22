import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { logout } from '../store/authSlice';
import { v4 as uuidv4 } from 'uuid';

const Dashboard = () => {
  const [joinRoomId, setJoinRoomId] = useState('');
  const [error, setError] = useState('');
  const { userInfo } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleCreateRoom = async () => {
    try {
      const newRoomId = uuidv4().slice(0, 8);
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      await axios.post(`${API_URL}/api/rooms`, 
        { roomId: newRoomId },
        { headers: { Authorization: `Bearer ${userInfo.token}` } }
      );
      navigate(`/room/${newRoomId}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create room');
    }
  };

  const handleJoinRoom = async (e) => {
    e.preventDefault();
    if (!joinRoomId.trim()) return;
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      await axios.get(`${API_URL}/api/rooms/${joinRoomId}`, {
        headers: { Authorization: `Bearer ${userInfo.token}` }
      });
      navigate(`/room/${joinRoomId}`);
    } catch (err) {
      setError('Room not found or unauthorized');
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome, {userInfo.username}</h1>
        <button className="btn btn-secondary" style={{ width: 'auto' }} onClick={() => dispatch(logout())}>
          Logout
        </button>
      </div>

      <div className="room-actions">
        <div style={{ flex: 1, paddingRight: '2rem', borderRight: '1px solid #e5e7eb' }}>
          <h2 style={{ marginBottom: '1rem', color: '#374151' }}>Create a New Room</h2>
          <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>Start a fresh collaborative whiteboard session with your team.</p>
          <button className="btn" onClick={handleCreateRoom}>+ New Whiteboard</button>
        </div>
        
        <div style={{ flex: 1, paddingLeft: '2rem' }}>
          <h2 style={{ marginBottom: '1rem', color: '#374151' }}>Join Existing Room</h2>
          <form onSubmit={handleJoinRoom}>
            <div className="input-group">
              <input 
                type="text" 
                placeholder="Enter Room Code (e.g. 1a2b3c)" 
                value={joinRoomId} 
                onChange={(e) => setJoinRoomId(e.target.value)} 
              />
            </div>
            <button type="submit" className="btn btn-secondary">Join Room</button>
          </form>
          {error && <div className="error-msg">{error}</div>}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
