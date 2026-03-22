import { setupCanvasHandlers } from '../src/sockets/canvasHandler.js';

describe('Canvas Socket Handlers', () => {
  it('should register draw-elements event', () => {
    const mockSocket = {
      on: jest.fn(),
      to: jest.fn().mockReturnThis(),
      emit: jest.fn(),
      user: { id: '123' }
    };
    setupCanvasHandlers({}, mockSocket);
    expect(mockSocket.on).toHaveBeenCalledWith('draw-elements', expect.any(Function));
    expect(mockSocket.on).toHaveBeenCalledWith('clear-canvas', expect.any(Function));
    expect(mockSocket.on).toHaveBeenCalledWith('undo-redo', expect.any(Function));
  });
});
