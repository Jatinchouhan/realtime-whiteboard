import Session from '../models/Session.js';

const BATCH_INTERVAL = 3000;
const pendingUpdates = new Map();

const flushUpdates = async (roomId) => {
  const updates = pendingUpdates.get(roomId);
  if (!updates || updates.length === 0) return;

  try {
    const session = await Session.findOne({ roomId });
    if (session) {
      const elementsMap = new Map(session.elements.map(e => [e.id, e]));
      for (const update of updates) {
        if (update.type === 'clear') {
           elementsMap.clear();
        } else {
           if (update.deleted) {
             elementsMap.delete(update.element.id);
           } else {
             elementsMap.set(update.element.id, update.element);
           }
        }
      }
      session.elements = Array.from(elementsMap.values());
      session.lastUpdated = new Date();
      await session.save();
    }
  } catch (err) {
    console.error(`Error flushing updates for room ${roomId}:`, err);
  } finally {
    pendingUpdates.delete(roomId);
  }
};

export const setupCanvasHandlers = (io, socket) => {
  socket.on('draw-elements', ({ roomId, elements }) => {
    socket.to(roomId).emit('elements-updated', { elements, userId: socket.user.id });

    if (!pendingUpdates.has(roomId)) {
      pendingUpdates.set(roomId, []);
      setTimeout(() => flushUpdates(roomId), BATCH_INTERVAL);
    }
    
    const roomUpdates = pendingUpdates.get(roomId);
    elements.forEach(el => roomUpdates.push({ element: el }));
  });

  socket.on('clear-canvas', ({ roomId }) => {
    socket.to(roomId).emit('canvas-cleared', { userId: socket.user.id });
    
    if (!pendingUpdates.has(roomId)) {
      pendingUpdates.set(roomId, []);
      setTimeout(() => flushUpdates(roomId), BATCH_INTERVAL);
    }
    pendingUpdates.get(roomId).push({ type: 'clear' });
  });

  socket.on('undo-redo', ({ roomId, elements, deletedIds }) => {
    socket.to(roomId).emit('elements-updated', { elements, deletedIds, userId: socket.user.id });
    
    if (!pendingUpdates.has(roomId)) {
      pendingUpdates.set(roomId, []);
      setTimeout(() => flushUpdates(roomId), BATCH_INTERVAL);
    }
    
    const roomUpdates = pendingUpdates.get(roomId);
    if(elements) elements.forEach(el => roomUpdates.push({ element: el }));
    if(deletedIds) deletedIds.forEach(id => roomUpdates.push({ deleted: true, element: { id } }));
  });
};
