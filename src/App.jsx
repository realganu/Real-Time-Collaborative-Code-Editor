import { useCallback, useEffect, useState } from 'react'
import ChatPanel from './components/ChatPanel'
import Editor from './components/Editor'
import EditorSettings from './components/EditorSettings'
import PreviewPane from './components/PreviewPane'
import RoomHeader from './components/RoomHeader'
import RoomInsights from './components/RoomInsights'
import RoomJoin from './components/RoomJoin'
import UserPresence from './components/UserPresence'
import useCollaboration from './hooks/useCollaboration'
import { defaultFiles, useEditorStore } from './store/useEditorStore'

const App = () => {
  const roomId = useEditorStore((state) => state.roomId)
  const user = useEditorStore((state) => state.user)
  const users = useEditorStore((state) => state.users)
  const files = useEditorStore((state) => state.files)
  const activeFile = useEditorStore((state) => state.activeFile)
  const history = useEditorStore((state) => state.history)
  const chat = useEditorStore((state) => state.chat)
  const remoteCursors = useEditorStore((state) => state.remoteCursors)
  const theme = useEditorStore((state) => state.theme)
  const connected = useEditorStore((state) => state.connected)
  const editorSettings = useEditorStore((state) => state.editorSettings)
  const lastSavedAt = useEditorStore((state) => state.lastSavedAt)
  const setSession = useEditorStore((state) => state.setSession)
  const setUsers = useEditorStore((state) => state.setUsers)
  const setFiles = useEditorStore((state) => state.setFiles)
  const setActiveFile = useEditorStore((state) => state.setActiveFile)
  const setHistory = useEditorStore((state) => state.setHistory)
  const setChat = useEditorStore((state) => state.setChat)
  const addHistory = useEditorStore((state) => state.addHistory)
  const clearRemoteCursors = useEditorStore((state) => state.clearRemoteCursors)
  const setConnected = useEditorStore((state) => state.setConnected)
  const setTheme = useEditorStore((state) => state.setTheme)
  const setLastSavedAt = useEditorStore((state) => state.setLastSavedAt)
  const [statusMessage, setStatusMessage] = useState('')
  const [focusMode, setFocusMode] = useState(false)

  const {
    ignoreNextChangeRef,
    emitCodeChange,
    emitCursorChange,
    emitMessage,
    emitSnapshot,
  } = useCollaboration()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    localStorage.setItem('rccode:settings', JSON.stringify(editorSettings))
  }, [editorSettings])

  const joined = Boolean(roomId && user.name)

  useEffect(() => {
    const url = new URL(window.location.href)
    if (joined) {
      url.searchParams.set('room', roomId)
    } else {
      url.searchParams.delete('room')
    }
    window.history.replaceState({}, '', url)
  }, [joined, roomId])

  const handleJoin = useCallback(
    ({ name, roomId: nextRoom, color }) => {
      setSession({ roomId: nextRoom, user: { ...user, name, color } })
    },
    [setSession, user]
  )

  const handleFilesChange = useCallback(
    (nextFiles, nextActive) => {
      setFiles(nextFiles)
      setActiveFile(nextActive)
      emitCodeChange(nextFiles, nextActive)
    },
    [emitCodeChange, setActiveFile, setFiles]
  )

  const handleActiveFileChange = useCallback(
    (nextActive) => {
      setActiveFile(nextActive)
      emitCodeChange(files, nextActive)
    },
    [emitCodeChange, files, setActiveFile]
  )

  const handleCopyRoom = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(roomId)
      setStatusMessage('Room ID copied')
    } catch {
      setStatusMessage('Unable to copy room ID')
    }
    window.setTimeout(() => setStatusMessage(''), 2000)
  }, [roomId])

  const handleCopyInvite = useCallback(async () => {
    try {
      const url = new URL(window.location.href)
      url.searchParams.set('room', roomId)
      await navigator.clipboard.writeText(url.toString())
      setStatusMessage('Invite link copied')
    } catch {
      setStatusMessage('Unable to copy invite link')
    }
    window.setTimeout(() => setStatusMessage(''), 2000)
  }, [roomId])

  const handleLeaveRoom = useCallback(() => {
    setSession({ roomId: '', user: { ...user, name: '' } })
    setFiles(defaultFiles)
    setActiveFile('html')
    setHistory([])
    setChat([])
    setUsers([])
    clearRemoteCursors()
    setConnected(false)
    setFocusMode(false)
  }, [
    clearRemoteCursors,
    setActiveFile,
    setChat,
    setConnected,
    setFiles,
    setHistory,
    setSession,
    setUsers,
    user,
  ])

  const handleSaveSnapshot = useCallback(() => {
    addHistory({ files, activeFile, ts: Date.now() })
    setLastSavedAt(Date.now())
    emitSnapshot(files, activeFile)
    setStatusMessage('Snapshot saved')
    window.setTimeout(() => setStatusMessage(''), 2000)
  }, [activeFile, addHistory, emitSnapshot, files, setLastSavedAt])

  const handleSendMessage = useCallback(
    (text) => {
      const timestamp = new Date()
      const message = {
        id: `${timestamp.getTime()}-${Math.random().toString(16).slice(2)}`,
        user: user.name,
        color: user.color,
        text,
        time: timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
      emitMessage(message)
    },
    [emitMessage, user.color, user.name]
  )

  if (!joined) {
    return <RoomJoin onJoin={handleJoin} />
  }

  return (
    <div className="min-h-screen text-slate-900 transition-colors duration-300 dark:text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-10">
        <RoomHeader
          roomId={roomId}
          connected={connected}
          statusMessage={statusMessage}
          usersCount={users.length}
          theme={theme}
          focusMode={focusMode}
          onCopyRoom={handleCopyRoom}
          onCopyLink={handleCopyInvite}
          onSaveSnapshot={handleSaveSnapshot}
          onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          onToggleFocus={() => setFocusMode((prev) => !prev)}
          onLeaveRoom={handleLeaveRoom}
        />

        <main
          className={`grid flex-1 gap-6 ${
            focusMode ? '' : 'xl:grid-cols-[minmax(0,1fr)_340px]'
          }`}
        >
          <section className="grid gap-6 xl:grid-rows-[minmax(0,1fr)_260px]">
            <Editor
              files={files}
              activeFile={activeFile}
              onFilesChange={handleFilesChange}
              onActiveFileChange={handleActiveFileChange}
              onCursorActivity={emitCursorChange}
              remoteCursors={remoteCursors}
              ignoreNextChangeRef={ignoreNextChangeRef}
              theme={theme}
            />
            <PreviewPane files={files} />
          </section>

          {!focusMode ? (
            <aside className="flex flex-col gap-6">
              <RoomInsights
                activeFile={activeFile}
                files={files}
                users={users}
                lastSavedAt={lastSavedAt}
                connected={connected}
              />
              <UserPresence users={users} currentUserId={user.id} />
              <EditorSettings />
              <div className="rounded-[24px] border border-white/40 bg-white/80 p-5 shadow-lift backdrop-blur dark:border-white/10 dark:bg-midnight-900/70">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Version history
                  </h3>
                  <span className="text-xs text-slate-400 dark:text-slate-500">
                    Last 5 saves
                  </span>
                </div>
                <ul className="mt-4 space-y-3">
                  {history.length === 0 && (
                    <li className="rounded-2xl border border-dashed border-slate-200 bg-white/60 px-4 py-3 text-sm text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
                      No snapshots yet. Start editing to capture changes.
                    </li>
                  )}
                  {history.map((snapshot, index) => (
                    <li
                      key={`${snapshot.ts}-${index}`}
                      className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      <span>Saved</span>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {new Date(snapshot.ts).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <ChatPanel messages={chat} onSend={handleSendMessage} onClear={() => setChat([])} />
            </aside>
          ) : null}
        </main>
      </div>
    </div>
  )
}

export default App
