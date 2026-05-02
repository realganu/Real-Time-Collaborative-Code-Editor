import { useEffect, useMemo, useRef } from 'react'
import MonacoEditor, { loader } from '@monaco-editor/react'
import * as monaco from 'monaco-editor'
import { useEditorStore } from '../store/useEditorStore'

loader.config({ monaco })

const languageByFile = {
  html: 'html',
  css: 'css',
  js: 'javascript',
}

const ensureCursorStyle = ({ userId, color }) => {
  const styleId = `cursor-style-${userId}`
  if (document.getElementById(styleId)) return
  const style = document.createElement('style')
  style.id = styleId
  style.textContent = `
    .cursor-${userId} { border-left: 2px solid ${color}; }
    .selection-${userId} { background: ${color}33; }
  `
  document.head.appendChild(style)
}

const Editor = ({
  files,
  activeFile,
  onFilesChange,
  onActiveFileChange,
  onCursorActivity,
  remoteCursors,
  ignoreNextChangeRef,
  theme,
}) => {
  const editorRef = useRef(null)
  const monacoRef = useRef(null)
  const decorationsRef = useRef([])
  const user = useEditorStore((state) => state.user)
  const editorSettings = useEditorStore((state) => state.editorSettings)

  const value = files?.[activeFile] ?? ''
  const language = languageByFile[activeFile]

  const tabs = useMemo(
    () => [
      { key: 'html', label: 'HTML' },
      { key: 'css', label: 'CSS' },
      { key: 'js', label: 'JS' },
    ],
    []
  )

  useEffect(() => {
    if (!editorRef.current || !monacoRef.current) return

    const editor = editorRef.current
    const monaco = monacoRef.current

    const decorations = Object.values(remoteCursors)
      .filter((cursor) => cursor.userId !== user.id)
      .map((cursor) => {
        ensureCursorStyle(cursor)
        const { selection, position } = cursor
        const range = selection
          ? new monaco.Range(
              selection.startLineNumber,
              selection.startColumn,
              selection.endLineNumber,
              selection.endColumn
            )
          : new monaco.Range(
              position.lineNumber,
              position.column,
              position.lineNumber,
              position.column
            )
        return {
          range,
          options: {
            className: selection ? `selection-${cursor.userId}` : '',
            beforeContentClassName: `cursor-${cursor.userId}`,
          },
        }
      })

    decorationsRef.current = editor.deltaDecorations(
      decorationsRef.current,
      decorations
    )
  }, [remoteCursors, user.id])

  const handleChange = (nextValue) => {
    if (ignoreNextChangeRef.current) {
      ignoreNextChangeRef.current = false
      return
    }
    const nextFiles = { ...files, [activeFile]: nextValue ?? '' }
    onFilesChange(nextFiles, activeFile)
  }

  const handleMount = (editor, monaco) => {
    editorRef.current = editor
    monacoRef.current = monaco

    editor.onDidChangeCursorSelection(() => {
      const selection = editor.getSelection()
      const position = editor.getPosition()
      if (!selection || !position) return

      onCursorActivity({
        userId: user.id,
        username: user.name,
        color: user.color,
        selection: {
          startLineNumber: selection.startLineNumber,
          startColumn: selection.startColumn,
          endLineNumber: selection.endLineNumber,
          endColumn: selection.endColumn,
        },
        position: {
          lineNumber: position.lineNumber,
          column: position.column,
        },
      })
    })
  }

  return (
    <div className="flex min-h-[360px] flex-col overflow-hidden rounded-[24px] border border-white/40 bg-white/80 shadow-lift backdrop-blur motion-safe:animate-fade-up dark:border-white/10 dark:bg-midnight-900/70">
      <div
        className="flex flex-wrap items-center gap-2 border-b border-white/50 bg-slate-50/80 px-4 py-3 dark:border-white/10 dark:bg-white/5"
        role="tablist"
        aria-label="Editor language"
      >
        <span className="mr-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          Editor
        </span>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-pressed={tab.key === activeFile}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              tab.key === activeFile
                ? 'bg-slate-900 text-white shadow-md dark:bg-white dark:text-slate-900'
                : 'border border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-700 dark:border-white/10 dark:text-slate-300 dark:hover:text-white'
            }`}
            onClick={() => onActiveFileChange(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="flex-1">
        <MonacoEditor
          height="100%"
          theme={theme === 'dark' ? 'vs-dark' : 'light'}
          language={language}
          value={value}
          onMount={handleMount}
          onChange={handleChange}
          options={{
            fontSize: editorSettings.fontSize,
            fontFamily: 'Cascadia Code, Fira Code, Consolas, monospace',
            scrollBeyondLastLine: false,
            renderLineHighlight: 'all',
            cursorSmoothCaretAnimation: 'on',
            automaticLayout: true,
            lineNumbers: editorSettings.lineNumbers ? 'on' : 'off',
            tabSize: editorSettings.tabSize,
            wordWrap: editorSettings.wordWrap ? 'on' : 'off',
            minimap: { enabled: editorSettings.minimap },
            ariaLabel: 'Collaborative code editor',
          }}
        />
      </div>
    </div>
  )
}

export default Editor
