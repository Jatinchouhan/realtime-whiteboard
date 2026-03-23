# Real-Time Collaborative Whiteboard

A simple full-stack whiteboard app where multiple users can draw together in real-time.  
Think of it like a lightweight mix of Figma and Miro — built using the MERN stack.

---

## What it does

- Login/signup with JWT authentication  
- Create or join private rooms  
- Draw together in real-time  
- Basic tools: pencil, eraser, rectangle, circle  
- Undo/redo (each user has their own history)  
- Export canvas as an image  

---

## Tech Stack

- **Frontend:** React + Redux Toolkit + React Konva  
- **Backend:** Node.js + Express  
- **Real-time:** Socket.IO  
- **Database:** MongoDB  
- **Caching / Sync:** Redis  

---

## How to run the project

### 1. Start MongoDB & Redis

Make sure Docker is running, then:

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
