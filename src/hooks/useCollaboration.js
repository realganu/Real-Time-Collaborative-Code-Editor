import { useEffect, useMemo, useRef } from 'react'
import { createSocket } from '../lib/socket'
import { useEditorStore } from '../store/useEditorStore'

const LOCAL_SAVE_PREFIX = 'rccode:'

const useCollaboration = () => {
  const socketRef = useRef(null)
  const ignoreNextChangeRef = useRef(false)
  const saveTimerRef = useRef(null)

  const roomId = useEditorStore((state) => state.roomId)
  const user = useEditorStore((state) => state.user)
  const files = useEditorStore((state) => state.files)
  const activeFile = useEditorStore((state) => state.activeFile)
  const setUsers = useEditorStore((state) => state.setUsers)
  const addUser = useEditorStore((state) => state.addUser)
  const removeUser = useEditorStore((state) => state.removeUser)
  const setFiles = useEditorStore((state) => state.setFiles)
  const setActiveFile = useEditorStore((state) => state.setActiveFile)
  const setHistory = useEditorStore((state) => state.setHistory)
  const setChat = useEditorStore((state) => state.setChat)
  const addMessage = useEditorStore((state) => state.addMessage)
  const setRemoteCursor = useEditorStore((state) => state.setRemoteCursor)
  const clearRemoteCursor = useEditorStore((state) => state.clearRemoteCursor)
  const setConnected = useEditorStore((state) => state.setConnected)
  const setLastSavedAt = useEditorStore((state) => state.setLastSavedAt)

  const socket = useMemo(() => createSocket(), [])

  useEffect(() => {
    socketRef.current = socket
    return () => socket.disconnect()
  }, [socket])

  useEffect(() => {
    if (!roomId || !user.name) return

    socket.connect()

    socket.on('connect', () => {
      setConnected(true)
      socket.emit('join-room', { roomId, user })
    })
    socket.on('disconnect', () => setConnected(false))

    socket.on('room-state', (state) => {
      const saved = localStorage.getItem(`${LOCAL_SAVE_PREFIX}${roomId}`)
      let local = null
      if (saved) {
        try {
          local = JSON.parse(saved)
        } catch (error) {
          console.warn('Removed corrupted local snapshot for room', roomId, error)
          localStorage.removeItem(`${LOCAL_SAVE_PREFIX}${roomId}`)
        }
      }
      const current = useEditorStore.getState()

      const nextFiles = state.files || local?.files || current.files
      const nextActive = state.activeFile || local?.activeFile || current.activeFile

      setUsers(state.users || [])
      setFiles(nextFiles)
      setActiveFile(nextActive)
      setHistory(state.history || [])
      setChat(state.chat || [])
    })

    socket.on('user-joined', (joined) => addUser(joined))
    socket.on('user-left', (left) => {
      removeUser(left.id)
      clearRemoteCursor(left.id)
    })

    socket.on('code-change', ({ files: remoteFiles, activeFile: remoteActive }) => {
      ignoreNextChangeRef.current = true
      setFiles(remoteFiles)
      setActiveFile(remoteActive)
    })

    socket.on('cursor-move', (cursor) => setRemoteCursor(cursor))

    socket.on('send-message', (message) => addMessage(message))

    socket.on('snapshot-saved', (history) => setHistory(history))

    return () => {
      socket.off('connect')
      socket.off('disconnect')
      socket.off('room-state')
      socket.off('user-joined')
      socket.off('user-left')
      socket.off('code-change')
      socket.off('cursor-move')
      socket.off('send-message')
      socket.off('snapshot-saved')
      socket.disconnect()
    }
  }, [
    socket,
    roomId,
    user,
    addMessage,
    addUser,
    clearRemoteCursor,
    removeUser,
    setActiveFile,
    setChat,
    setConnected,
    setFiles,
    setHistory,
    setRemoteCursor,
    setUsers,
  ])

  useEffect(() => {
    if (!roomId) return
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    saveTimerRef.current = setTimeout(() => {
      localStorage.setItem(
        `${LOCAL_SAVE_PREFIX}${roomId}`,
        JSON.stringify({ files, activeFile })
      )
      setLastSavedAt(Date.now())
    }, 400)
  }, [roomId, files, activeFile, setLastSavedAt])

  const emitCodeChange = (nextFiles, nextActive) => {
    if (!socketRef.current || !socketRef.current.connected) return
    socketRef.current.emit('code-change', {
      roomId,
      files: nextFiles,
      activeFile: nextActive,
    })
  }

  const emitCursorChange = (cursor) => {
    if (!socketRef.current || !socketRef.current.connected) return
    socketRef.current.emit('cursor-move', { roomId, cursor })
  }

  const emitMessage = (message) => {
    if (!socketRef.current || !socketRef.current.connected) return
    socketRef.current.emit('send-message', { roomId, message })
  }

  const emitSnapshot = (nextFiles, nextActive) => {
    if (!socketRef.current || !socketRef.current.connected) return
    socketRef.current.emit('save-snapshot', {
      roomId,
      files: nextFiles,
      activeFile: nextActive,
    })
  }

  return {
    socket,
    ignoreNextChangeRef,
    emitCodeChange,
    emitCursorChange,
    emitMessage,
    emitSnapshot,
  }
}

export default useCollaboration
