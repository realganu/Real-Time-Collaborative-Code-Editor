import { useMemo } from 'react'

const formatCount = (value) => value.toLocaleString()

const RoomInsights = ({ activeFile, files, users, lastSavedAt, connected }) => {
  const stats = useMemo(() => {
    const content = files?.[activeFile] ?? ''
    const lines = content ? content.split(/\r?\n/).length : 0
    const words = content.trim() ? content.trim().split(/\s+/).length : 0
    return {
      characters: content.length,
      lines,
      words,
    }
  }, [activeFile, files])

  const lastSavedLabel = lastSavedAt
    ? new Date(lastSavedAt).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      })
    : 'Not saved yet'

  return (
    <div className="rounded-[24px] border border-white/40 bg-white/80 p-5 shadow-lift backdrop-blur motion-safe:animate-fade-up dark:border-white/10 dark:bg-midnight-900/70">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Workspace insights
        </h3>
        <span className="text-xs text-slate-400 dark:text-slate-500">
          {connected ? 'Live sync on' : 'Offline mode'}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 dark:border-white/10 dark:bg-white/5">
          <p className="text-xs text-slate-400 dark:text-slate-500">Active file</p>
          <p className="mt-2 font-semibold text-slate-900 dark:text-white">
            {activeFile.toUpperCase()}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 dark:border-white/10 dark:bg-white/5">
          <p className="text-xs text-slate-400 dark:text-slate-500">Collaborators</p>
          <p className="mt-2 font-semibold text-slate-900 dark:text-white">
            {formatCount(users.length)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 dark:border-white/10 dark:bg-white/5">
          <p className="text-xs text-slate-400 dark:text-slate-500">Lines</p>
          <p className="mt-2 font-semibold text-slate-900 dark:text-white">
            {formatCount(stats.lines)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 dark:border-white/10 dark:bg-white/5">
          <p className="text-xs text-slate-400 dark:text-slate-500">Words</p>
          <p className="mt-2 font-semibold text-slate-900 dark:text-white">
            {formatCount(stats.words)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 dark:border-white/10 dark:bg-white/5">
          <p className="text-xs text-slate-400 dark:text-slate-500">Characters</p>
          <p className="mt-2 font-semibold text-slate-900 dark:text-white">
            {formatCount(stats.characters)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 dark:border-white/10 dark:bg-white/5">
          <p className="text-xs text-slate-400 dark:text-slate-500">Last saved</p>
          <p className="mt-2 font-semibold text-slate-900 dark:text-white">
            {lastSavedLabel}
          </p>
        </div>
      </div>
    </div>
  )
}

export default RoomInsights
