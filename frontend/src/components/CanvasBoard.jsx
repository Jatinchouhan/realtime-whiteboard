import React, { useState, useEffect } from 'react';
import { Stage, Layer, Line, Rect, Circle } from 'react-konva';
import { useSelector, useDispatch } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { updateElements, pushToHistory } from '../store/canvasSlice';

const CanvasBoard = React.forwardRef(({ tool, color, strokeWidth, drawElements }, ref) => {
  const { elements } = useSelector(state => state.canvas);
  const elementsArray = Object.values(elements);
  const dispatch = useDispatch();
  
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentElement, setCurrentElement] = useState(null);
  
  const [dimensions, setDimensions] = useState({ width: window.innerWidth - 250, height: window.innerHeight - 60 });
  
  useEffect(() => {
    const handleResize = () => {
      const container = document.getElementById('canvas-container');
      if (container) {
        setDimensions({ width: container.offsetWidth, height: container.offsetHeight });
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    
    const timer = setTimeout(handleResize, 100);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, []);

  const handleMouseDown = (e) => {
    setIsDrawing(true);
    const pos = e.target.getStage().getPointerPosition();
    const id = uuidv4();

    const newElement = {
      id,
      type: tool === 'eraser' ? 'pencil' : tool,
      stroke: color,
      strokeWidth,
      points: [pos.x, pos.y],
      x: pos.x,
      y: pos.y,
      width: 0,
      height: 0,
    };

    if (tool === 'eraser') {
      newElement.stroke = '#f9fafb'; 
      newElement.strokeWidth = strokeWidth * 2;
    }

    setCurrentElement(newElement);
  };

  const handleMouseMove = (e) => {
    if (!isDrawing || !currentElement) return;

    const stage = e.target.getStage();
    const point = stage.getPointerPosition();
    
    let updatedElement = { ...currentElement };

    if (tool === 'pencil' || tool === 'eraser') {
      updatedElement.points = [...updatedElement.points, point.x, point.y];
    } else if (tool === 'rectangle') {
      updatedElement.width = point.x - updatedElement.x;
      updatedElement.height = point.y - updatedElement.y;
    } else if (tool === 'circle') {
      const dx = point.x - updatedElement.x;
      const dy = point.y - updatedElement.y;
      updatedElement.width = Math.sqrt(dx * dx + dy * dy); 
    }

    setCurrentElement(updatedElement);
  };

  const handleMouseUp = () => {
    if (!isDrawing || !currentElement) return;
    setIsDrawing(false);

    if ((tool === 'pencil' || tool === 'eraser') && currentElement.points.length <= 2) {
      setCurrentElement(null);
      return; 
    }

    dispatch(updateElements([currentElement]));
    dispatch(pushToHistory([currentElement]));
    drawElements([currentElement]);
    
    setCurrentElement(null);
  };

  const renderElement = (el) => {
    switch (el.type) {
      case 'pencil':
      case 'eraser':
        return (
          <Line
            key={el.id}
            points={el.points}
            stroke={el.stroke}
            strokeWidth={el.strokeWidth}
            tension={0.5}
            lineCap="round"
            lineJoin="round"
          />
        );
      case 'rectangle':
        return (
          <Rect
            key={el.id}
            x={el.x}
            y={el.y}
            width={el.width}
            height={el.height}
            stroke={el.stroke}
            strokeWidth={el.strokeWidth}
          />
        );
      case 'circle':
        return (
          <Circle
            key={el.id}
            x={el.x}
            y={el.y}
            radius={el.width}
            stroke={el.stroke}
            strokeWidth={el.strokeWidth}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Stage
      ref={ref}
      width={dimensions.width}
      height={dimensions.height}
      onMouseDown={handleMouseDown}
      onMousemove={handleMouseMove}
      onMouseup={handleMouseUp}
      onTouchStart={handleMouseDown}
      onTouchMove={handleMouseMove}
      onTouchEnd={handleMouseUp}
    >
      <Layer>
        {elementsArray.map((el) => renderElement(el))}
        {currentElement && renderElement(currentElement)}
      </Layer>
    </Stage>
  );
});

export default CanvasBoard;
