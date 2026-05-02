import { create } from 'zustand'

const createUserId = () => {
  if (globalThis.crypto?.randomUUID) return crypto.randomUUID()
  return `user-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

const defaultFiles = {
  html: '<h1>Welcome</h1>\n<p>Edit HTML, CSS, and JS to see updates.</p>\n',
  css: 'body {\n  font-family: system-ui, sans-serif;\n  padding: 24px;\n  background: #f7f4ef;\n}\n\nh1 {\n  color: #1f2a44;\n}\n',
  js: "const message = 'Live preview ready.'\nconsole.log(message)\n",
}

const defaultEditorSettings = {
  fontSize: 14,
  wordWrap: true,
  minimap: false,
  lineNumbers: true,
  tabSize: 2,
}

const loadEditorSettings = () => {
  if (typeof window === 'undefined') return defaultEditorSettings
  const saved = localStorage.getItem('rccode:settings')
  if (!saved) return defaultEditorSettings
  try {
    const parsed = JSON.parse(saved)
    return { ...defaultEditorSettings, ...parsed }
  } catch (error) {
    console.warn('Unable to load editor settings', error)
    return defaultEditorSettings
  }
}

const useEditorStore = create((set) => ({
  roomId: '',
  user: { id: createUserId(), name: '', color: '#f97316' },
  users: [],
  files: defaultFiles,
  activeFile: 'html',
  history: [],
  chat: [],
  remoteCursors: {},
  theme: 'dark',
  connected: false,
  editorSettings: loadEditorSettings(),
  lastSavedAt: null,
  setSession: ({ roomId, user }) => set({ roomId, user }),
  setUsers: (users) => set({ users }),
  addUser: (user) => set((state) => ({ users: [...state.users, user] })),
  removeUser: (userId) =>
    set((state) => ({ users: state.users.filter((u) => u.id !== userId) })),
  setFiles: (files) => set({ files }),
  setActiveFile: (activeFile) => set({ activeFile }),
  setHistory: (history) => set({ history }),
  addHistory: (snapshot) =>
    set((state) => ({
      history: [snapshot, ...state.history].slice(0, 5),
    })),
  setChat: (chat) => set({ chat }),
  addMessage: (message) =>
    set((state) => ({ chat: [...state.chat, message] })),
  setRemoteCursor: (cursor) =>
    set((state) => ({
      remoteCursors: { ...state.remoteCursors, [cursor.userId]: cursor },
    })),
  clearRemoteCursors: () => set({ remoteCursors: {} }),
  clearRemoteCursor: (userId) =>
    set((state) => {
      const next = { ...state.remoteCursors }
      delete next[userId]
      return { remoteCursors: next }
    }),
  setTheme: (theme) => set({ theme }),
  setConnected: (connected) => set({ connected }),
  setEditorSettings: (settings) => set({ editorSettings: settings }),
  updateEditorSettings: (partial) =>
    set((state) => ({
      editorSettings: { ...state.editorSettings, ...partial },
    })),
  setLastSavedAt: (timestamp) => set({ lastSavedAt: timestamp }),
}))

export { useEditorStore, defaultFiles, defaultEditorSettings }
