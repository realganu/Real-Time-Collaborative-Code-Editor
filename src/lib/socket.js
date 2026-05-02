import { io } from 'socket.io-client'

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:4000'

const createSocket = () =>
  io(SOCKET_URL, {
    autoConnect: false,
    transports: ['websocket'],
  })

export { SOCKET_URL, createSocket }
