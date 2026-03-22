import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { pushToHistory, setHistoryStep, removeElements, updateElements } from '../store/canvasSlice';

const Toolbar = ({ currentTool, setCurrentTool, strokeColor, setStrokeColor, strokeWidth, setStrokeWidth, clearCanvas, undoRedo, handleExport }) => {
  const { history, historyStep } = useSelector(state => state.canvas);
  const dispatch = useDispatch();

  const handleUndo = () => {
    if (historyStep < 0) return;
    const stepToUndo = history[historyStep];
    dispatch(setHistoryStep(historyStep - 1));
    dispatch(removeElements(stepToUndo.map(el => el.id)));
    undoRedo([], stepToUndo.map(el => el.id));
  };

  const handleRedo = () => {
    if (historyStep >= history.length - 1) return;
    const stepToRedo = history[historyStep + 1];
    dispatch(setHistoryStep(historyStep + 1));
    dispatch(updateElements(stepToRedo));
    undoRedo(stepToRedo, []);
  };

  return (
    <aside className="toolbar">
      <div className="tool-group">
        <h3>Drawing Tools</h3>
        <div className="tool-buttons">
          <button className={`tool-btn ${currentTool === 'pencil' ? 'active' : ''}`} onClick={() => setCurrentTool('pencil')}>
            ✏️ Pencil
          </button>
          <button className={`tool-btn ${currentTool === 'rectangle' ? 'active' : ''}`} onClick={() => setCurrentTool('rectangle')}>
            ⬜ Rect
          </button>
          <button className={`tool-btn ${currentTool === 'circle' ? 'active' : ''}`} onClick={() => setCurrentTool('circle')}>
            ⭕ Circle
          </button>
          <button className={`tool-btn ${currentTool === 'eraser' ? 'active' : ''}`} onClick={() => setCurrentTool('eraser')}>
            🧽 Eraser
          </button>
        </div>
      </div>

      <div className="tool-group">
        <h3>Stroke Color</h3>
        <input 
          type="color" 
          value={strokeColor} 
          onChange={(e) => setStrokeColor(e.target.value)} 
          style={{ width: '100%', height: '40px', cursor: 'pointer', border: 'none', padding: 0 }}
        />
      </div>

      <div className="tool-group">
        <h3>Stroke Width ({strokeWidth}px)</h3>
        <input 
          type="range" 
          min="1" max="20" 
          value={strokeWidth} 
          onChange={(e) => setStrokeWidth(parseInt(e.target.value))} 
          style={{ width: '100%' }}
        />
      </div>

      <div className="tool-group">
        <h3>Actions</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <button className="btn btn-secondary" style={{ backgroundColor: '#10b981', color: 'white' }} onClick={handleExport}>
            💾 Export PNG
          </button>
          <button className="btn btn-secondary" onClick={handleUndo} disabled={historyStep < 0}>
            ↩️ Undo
          </button>
          <button className="btn btn-secondary" onClick={handleRedo} disabled={historyStep >= history.length - 1}>
            ↪️ Redo
          </button>
          <button 
            className="btn" 
            style={{ backgroundColor: '#ef4444' }} 
            onClick={clearCanvas}
          >
            🗑️ Clear Canvas
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Toolbar;
