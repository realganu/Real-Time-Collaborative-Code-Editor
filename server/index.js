/* global process */
import express from 'express'
import http from 'http'
import cors from 'cors'
import { Server } from 'socket.io'

const PORT = process.env.PORT || 4000
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173'

const app = express()
app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }))
app.get('/health', (_req, res) => res.json({ ok: true }))

const server = http.createServer(app)
const io = new Server(server, {
  cors: { origin: CLIENT_ORIGIN, credentials: true },
})

const rooms = new Map()

const getRoomState = (roomId) => {
  if (!rooms.has(roomId)) {
    rooms.set(roomId, {
      files: {
        html: '<h1>Welcome</h1>\n<p>Edit HTML, CSS, and JS to see updates.</p>\n',
        css: 'body {\n  font-family: system-ui, sans-serif;\n  padding: 24px;\n  background: #f7f4ef;\n}\n\nh1 {\n  color: #1f2a44;\n}\n',
        js: "const message = 'Live preview ready.'\nconsole.log(message)\n",
      },
      activeFile: 'html',
      history: [],
      users: new Map(),
      cursors: new Map(),
      chat: [],
    })
  }
  return rooms.get(roomId)
}

const pushHistory = (state, files, activeFile) => {
  const snapshot = { files, activeFile, ts: Date.now() }
  const latest = state.history[0]
  if (latest && JSON.stringify(latest.files) === JSON.stringify(files)) return
  state.history.unshift(snapshot)
  if (state.history.length > 5) state.history.pop()
}

io.on('connection', (socket) => {
  socket.on('join-room', ({ roomId, user }) => {
    const state = getRoomState(roomId)
    socket.join(roomId)

    state.users.set(socket.id, user)

    socket.emit('room-state', {
      files: state.files,
      activeFile: state.activeFile,
      history: state.history,
      users: Array.from(state.users.values()),
      chat: state.chat,
    })

    socket.to(roomId).emit('user-joined', user)
  })

  socket.on('code-change', ({ roomId, files, activeFile }) => {
    const state = getRoomState(roomId)
    state.files = files
    state.activeFile = activeFile
    socket.to(roomId).emit('code-change', { files, activeFile })
  })

  socket.on('cursor-move', ({ roomId, cursor }) => {
    const state = getRoomState(roomId)
    state.cursors.set(socket.id, cursor)
    socket.to(roomId).emit('cursor-move', cursor)
  })

  socket.on('send-message', ({ roomId, message }) => {
    const state = getRoomState(roomId)
    state.chat.push(message)
    if (state.chat.length > 100) state.chat.shift()
    io.to(roomId).emit('send-message', message)
  })

  socket.on('save-snapshot', ({ roomId, files, activeFile }) => {
    const state = getRoomState(roomId)
    state.files = files
    state.activeFile = activeFile
    pushHistory(state, files, activeFile)
    io.to(roomId).emit('snapshot-saved', state.history)
  })

  socket.on('disconnecting', () => {
    for (const roomId of socket.rooms) {
      if (roomId === socket.id) continue
      const state = rooms.get(roomId)
      if (!state) continue
      const user = state.users.get(socket.id)
      state.users.delete(socket.id)
      state.cursors.delete(socket.id)
      if (user) {
        socket.to(roomId).emit('user-left', user)
      }
      if (state.users.size === 0) {
        rooms.delete(roomId)
      }
    }
  })
})

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`)
})
