import Session from '../models/Session.js';

export const setupRoomHandlers = (io, socket) => {
  socket.on('join-room', async ({ roomId }) => {
    try {
      socket.join(roomId);
      socket.roomId = roomId;

      let session = await Session.findOne({ roomId });
      if (!session) {
        throw new Error('Room not found');
      }

      const userExists = session.users.find(u => u.userId.toString() === socket.user.id);
      if (!userExists) {
        session.users.push({ userId: socket.user.id, joinedAt: new Date() });
        await session.save();
      }

      socket.to(roomId).emit('user-joined', { userId: socket.user.id, username: socket.user.username });
      
      socket.emit('room-joined', { 
        roomId, 
        elements: session.elements 
      });

    } catch (error) {
      socket.emit('error', { message: error.message });
    }
  });

  socket.on('leave-room', () => {
    if (socket.roomId) {
      socket.leave(socket.roomId);
      socket.to(socket.roomId).emit('user-left', { userId: socket.user.id });
      socket.roomId = null;
    }
  });

  socket.on('disconnecting', () => {
    for (const room of socket.rooms) {
      if (room !== socket.id) {
        socket.to(room).emit('user-left', { userId: socket.user.id, username: socket.user.username });
      }
    }
  });
};
