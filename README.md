# Real-Time Collaborative Code Editor

Production-ready starter for a collaborative Monaco-based editor with live cursors, chat, presence, version history, and a preview pane.

## File Structure

```
.
├── server
│   ├── index.js
│   └── package.json
├── src
│   ├── components
│   │   ├── ChatPanel.jsx
│   │   ├── Editor.jsx
│   │   ├── PreviewPane.jsx
│   │   ├── RoomJoin.jsx
│   │   └── UserPresence.jsx
│   ├── hooks
│   │   └── useCollaboration.js
│   ├── lib
│   │   └── socket.js
│   ├── store
│   │   └── useEditorStore.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── package.json
└── vite.config.js
```

## Setup

Install dependencies for the client and server:

```
npm install
npm --prefix server install
```

Start both servers (client + API):

```
npm run dev
```

Client: http://localhost:5173
Server: http://localhost:4000

## How It Works

- Rooms are created on-demand in memory when the first user joins.
- Code changes, cursor updates, and chat messages are broadcast with Socket.io.
- Snapshots are shared across the room when you click Save snapshot; the last 5 are retained.
- Local auto-save stores room files in localStorage for quick recovery.
- HTML/CSS/JS preview runs in a sandboxed iframe.

## Configuration

Set the Socket.io URL for the client:

```
VITE_SOCKET_URL=http://localhost:4000
```
