import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { useDispatch, useSelector } from 'react-redux';
import { setCanvasElements, updateElements, removeElements, clearCanvasState } from '../store/canvasSlice';

const SOCKET_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const useSocket = (roomId) => {
  const socketRef = useRef(null);
  const dispatch = useDispatch();
  const { userInfo } = useSelector(state => state.auth);

  useEffect(() => {
    if (!userInfo?.token || !roomId) return;

    socketRef.current = io(SOCKET_URL, {
      auth: { token: userInfo.token }
    });

    socketRef.current.on('connect', () => {
      socketRef.current.emit('join-room', { roomId });
    });

    socketRef.current.on('room-joined', ({ elements }) => {
      dispatch(setCanvasElements(elements));
    });

    socketRef.current.on('elements-updated', ({ elements, deletedIds }) => {
      if (elements && elements.length > 0) {
        dispatch(updateElements(elements));
      }
      if (deletedIds && deletedIds.length > 0) {
        dispatch(removeElements(deletedIds));
      }
    });

    socketRef.current.on('canvas-cleared', () => {
      dispatch(clearCanvasState());
    });

    socketRef.current.on('error', (err) => {
      console.error('Socket error:', err.message);
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [roomId, userInfo?.token, dispatch]);

  const drawElements = (elements) => {
    socketRef.current?.emit('draw-elements', { roomId, elements });
  };

  const clearCanvas = () => {
    dispatch(clearCanvasState());
    socketRef.current?.emit('clear-canvas', { roomId });
  };

  const undoRedo = (elements, deletedIds) => {
    socketRef.current?.emit('undo-redo', { roomId, elements, deletedIds });
  };

  return { drawElements, clearCanvas, undoRedo };
};
