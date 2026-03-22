import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Room from './pages/Room';
import './index.css';

function App() {
  const { userInfo } = useSelector((state) => state.auth);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={!userInfo ? <Login /> : <Navigate to="/" />} />
        <Route path="/" element={userInfo ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/room/:roomId" element={userInfo ? <Room /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
