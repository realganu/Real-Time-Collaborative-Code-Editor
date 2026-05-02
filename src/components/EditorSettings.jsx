import { useEditorStore } from '../store/useEditorStore'

const EditorSettings = () => {
  const settings = useEditorStore((state) => state.editorSettings)
  const updateEditorSettings = useEditorStore((state) => state.updateEditorSettings)

  const toggleSetting = (key) => () => updateEditorSettings({ [key]: !settings[key] })

  return (
    <div className="rounded-[24px] border border-white/40 bg-white/80 p-5 shadow-lift backdrop-blur motion-safe:animate-fade-up dark:border-white/10 dark:bg-midnight-900/70">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Editor preferences
        </h3>
        <span className="text-xs text-slate-400 dark:text-slate-500">Personal</span>
      </div>

      <div className="mt-4 grid gap-3 text-sm">
        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 dark:border-white/10 dark:bg-white/5">
          <div>
            <p className="font-semibold text-slate-800 dark:text-white">Word wrap</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Keep long lines readable</p>
          </div>
          <button
            type="button"
            onClick={toggleSetting('wordWrap')}
            aria-pressed={settings.wordWrap}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              settings.wordWrap
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'border border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-300'
            }`}
          >
            {settings.wordWrap ? 'On' : 'Off'}
          </button>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 dark:border-white/10 dark:bg-white/5">
          <div>
            <p className="font-semibold text-slate-800 dark:text-white">Minimap</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Quick file overview</p>
          </div>
          <button
            type="button"
            onClick={toggleSetting('minimap')}
            aria-pressed={settings.minimap}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              settings.minimap
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'border border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-300'
            }`}
          >
            {settings.minimap ? 'On' : 'Off'}
          </button>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 dark:border-white/10 dark:bg-white/5">
          <div>
            <p className="font-semibold text-slate-800 dark:text-white">Line numbers</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Easier debugging</p>
          </div>
          <button
            type="button"
            onClick={toggleSetting('lineNumbers')}
            aria-pressed={settings.lineNumbers}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              settings.lineNumbers
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                : 'border border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-300'
            }`}
          >
            {settings.lineNumbers ? 'On' : 'Off'}
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 dark:border-white/10 dark:bg-white/5">
          <div className="flex items-center justify-between">
            <p className="font-semibold text-slate-800 dark:text-white">Font size</p>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {settings.fontSize}px
            </span>
          </div>
          <input
            type="range"
            min="12"
            max="18"
            step="1"
            value={settings.fontSize}
            onChange={(event) =>
              updateEditorSettings({ fontSize: Number(event.target.value) })
            }
            className="mt-3 w-full accent-slate-900 dark:accent-white"
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 dark:border-white/10 dark:bg-white/5">
          <label className="flex items-center justify-between gap-3">
            <span className="font-semibold text-slate-800 dark:text-white">Tab size</span>
            <select
              value={settings.tabSize}
              onChange={(event) =>
                updateEditorSettings({ tabSize: Number(event.target.value) })
              }
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 dark:border-white/10 dark:bg-midnight-900 dark:text-slate-100 dark:focus:border-white/20 dark:focus:ring-white/10"
            >
              <option value={2}>2 spaces</option>
              <option value={4}>4 spaces</option>
              <option value={8}>8 spaces</option>
            </select>
          </label>
        </div>
      </div>
    </div>
  )
}

export default EditorSettings
