import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useSocket } from '../hooks/useSocket';
import CanvasBoard from '../components/CanvasBoard';
import Toolbar from '../components/Toolbar';
import { clearCanvasState } from '../store/canvasSlice';
import './Room.css';

const Room = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userInfo } = useSelector(state => state.auth);
  const { drawElements, clearCanvas, undoRedo } = useSocket(roomId);
  const stageRef = useRef(null);
  
  const handleExport = () => {
    if (!stageRef.current) return;
    const uri = stageRef.current.toDataURL();
    const link = document.createElement('a');
    link.download = `whiteboard-${roomId}.png`;
    link.href = uri;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const [currentTool, setCurrentTool] = useState('pencil');
  const [strokeColor, setStrokeColor] = useState('#000000');
  const [strokeWidth, setStrokeWidth] = useState(3);

  useEffect(() => {
    if (!userInfo) navigate('/login');
    return () => { dispatch(clearCanvasState()); };
  }, [userInfo, navigate, dispatch]);

  return (
    <div className="room-container">
      <header className="room-header">
        <div className="room-info">
          <h2>Whiteboard: {roomId}</h2>
          <span className="badge">Live</span>
        </div>
        <button className="btn btn-secondary" style={{ width: 'auto' }} onClick={() => navigate('/')}>
          Leave Room
        </button>
      </header>
      
      <div className="room-workspace">
        <Toolbar 
          currentTool={currentTool} 
          setCurrentTool={setCurrentTool}
          strokeColor={strokeColor}
          setStrokeColor={setStrokeColor}
          strokeWidth={strokeWidth}
          setStrokeWidth={setStrokeWidth}
          clearCanvas={clearCanvas}
          undoRedo={undoRedo}
          handleExport={handleExport}
        />
        <main className="canvas-wrapper" id="canvas-container">
          <CanvasBoard 
            ref={stageRef}
            tool={currentTool} 
            color={strokeColor} 
            strokeWidth={strokeWidth} 
            drawElements={drawElements}
          />
        </main>
      </div>
    </div>
  );
};

export default Room;
