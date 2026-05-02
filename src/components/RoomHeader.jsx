const RoomHeader = ({
  roomId,
  connected,
  statusMessage,
  usersCount,
  theme,
  focusMode,
  onCopyRoom,
  onCopyLink,
  onSaveSnapshot,
  onToggleTheme,
  onToggleFocus,
  onLeaveRoom,
}) => {
  const neutralButton =
    'rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/10 dark:text-slate-200'
  const primaryButton =
    'rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-white dark:text-slate-900'

  return (
    <header className="relative overflow-hidden rounded-[28px] border border-white/40 bg-white/80 p-6 shadow-lift backdrop-blur motion-safe:animate-fade-up dark:border-white/10 dark:bg-midnight-900/70">
      <div className="pointer-events-none absolute -right-14 -top-16 h-44 w-44 rounded-full bg-gradient-to-br from-sky-400/20 via-indigo-400/10 to-fuchsia-400/20 blur-2xl" />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
            Room
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold text-slate-900 dark:text-white sm:text-3xl">
              {roomId}
            </h1>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200">
              Live collaboration
            </span>
            <span className="rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-semibold text-slate-600 dark:border-white/10 dark:bg-white/10 dark:text-slate-200">
              {usersCount} collaborators
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Share the room ID or invite link so your team can jump in instantly.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              connected
                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-200'
                : 'bg-rose-500/15 text-rose-700 dark:text-rose-200'
            }`}
          >
            {connected ? 'Connected' : 'Offline'}
          </span>
          {statusMessage ? (
            <span
              role="status"
              aria-live="polite"
              className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-200"
            >
              {statusMessage}
            </span>
          ) : null}
          <button type="button" onClick={onCopyRoom} className={neutralButton}>
            Copy room ID
          </button>
          <button type="button" onClick={onCopyLink} className={neutralButton}>
            Copy invite link
          </button>
          <button type="button" onClick={onSaveSnapshot} className={primaryButton}>
            Save snapshot
          </button>
          <button type="button" onClick={onToggleFocus} className={neutralButton}>
            {focusMode ? 'Exit focus' : 'Focus mode'}
          </button>
          <button type="button" onClick={onToggleTheme} className={neutralButton}>
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
          <button
            type="button"
            onClick={onLeaveRoom}
            className="rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 transition hover:-translate-y-0.5 hover:shadow-md dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-200"
          >
            Leave room
          </button>
        </div>
      </div>
    </header>
  )
}

export default RoomHeader
