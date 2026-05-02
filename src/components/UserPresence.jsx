const UserPresence = ({ users, currentUserId }) => (
  <div className="rounded-[24px] border border-white/40 bg-white/80 p-5 shadow-lift backdrop-blur motion-safe:animate-fade-up dark:border-white/10 dark:bg-midnight-900/70">
    <div className="flex items-center justify-between">
      <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
        Active users
      </h3>
      <span className="rounded-full border border-slate-200 bg-white/80 px-2.5 py-1 text-xs font-semibold text-slate-500 dark:border-white/10 dark:bg-white/10 dark:text-slate-300">
        {users.length}
      </span>
    </div>
    <ul className="mt-4 space-y-3" aria-label="Active collaborators">
      {users.map((user) => {
        const isCurrent = user.id === currentUserId
        return (
          <li
            key={user.id}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
          >
            <span className="flex items-center gap-3">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: user.color }}
                aria-hidden="true"
              />
              <span>{user.name}</span>
            </span>
            {isCurrent ? (
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[0.65rem] font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-200">
                You
              </span>
            ) : null}
          </li>
        )
      })}
      {users.length === 0 && (
        <li className="rounded-2xl border border-dashed border-slate-200 bg-white/60 px-4 py-3 text-sm text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
          Waiting for others to join.
        </li>
      )}
    </ul>
  </div>
)

export default UserPresence
