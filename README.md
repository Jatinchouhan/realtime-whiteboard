# Real-Time Collaborative Whiteboard

A production-ready full-stack MERN application for a real-time collaborative workspace, inspired by Figma and Miro. Features real-time sockets synchronized over Redis, batch persistence to MongoDB, and a Redux Toolkit + React-Konva frontend.

## 🏗️ Architecture

```mermaid
graph TD;
    Client1[Frontend React + Konva] <-->|WebSocket + JWT| SocketIO;
    Client2[Frontend React + Konva] <-->|WebSocket + JWT| SocketIO;
    SocketIO <--> Server1[Backend Node.js];
    SocketIO <--> Server2[Backend Node.js];
    Server1 <-->|Redis Adapter| RedisPubSub[(Redis Pub/Sub)];
    Server2 <-->|Redis Adapter| RedisPubSub;
    Server1 <-->|Batch Writes| MongoDB[(MongoDB)];
    Server2 <-->|Batch Writes| MongoDB;
```

## ✨ Core Features
- JWT-based Auth
- Private Live Rooms
- Collaborative Canvas Tooling (Pencil, Eraser, Rectangle, Circle)
- Real-Time Synchronization via `Socket.IO`
- LWW-style DB batch flushing
- Isolated User Undo/Redo Stacks
- Export to PNG

## 🚀 Setup & Execution

### 1. Infrastructure (MongoDB & Redis)
Ensure Docker is installed and running, then start the containerized dependencies:
```bash
docker-compose up -d
```

### 2. Backend API
Install dependencies and run the Node.js Express server:
```bash
cd backend
npm install
npm run dev
```
*(Server listens on `http://localhost:5000`)*

### 3. Frontend React App
Install dependencies and run the Vite dev server:
```bash
cd frontend
npm install
npm run dev
```
*(Client runs on `http://localhost:5173`)*

## 🧪 Testing
- **Backend**: Run `npm test` inside the backend directory to execute Jest specs targeting Socket logic.
- **Frontend**: Canvas logic tests are included in `src/store/canvasSlice.test.js`.

## 🧱 Scaling
By utilizing the `@socket.io/redis-adapter` and native Mongoose batch operations (`pendingUpdates`), the stack scales seamlessly horizontally to handle 50-100+ concurrent users per room with <100ms latency constraints.
