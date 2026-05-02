import { useState } from 'react'

const colors = ['#f97316', '#22c55e', '#3b82f6', '#f43f5e', '#14b8a6']

const createRoomId = () => {
  if (globalThis.crypto?.randomUUID) {
    return `room-${crypto.randomUUID().slice(0, 8)}`
  }
  return `room-${Math.random().toString(36).slice(2, 9)}`
}

const RoomJoin = ({ onJoin }) => {
  const [name, setName] = useState('')
  const [roomId, setRoomId] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    return params.get('room') ?? ''
  })
  const [touched, setTouched] = useState({ name: false, roomId: false })
  const [errors, setErrors] = useState({})

  const validate = (nextName, nextRoom) => {
    const nextErrors = {}
    if (!nextName.trim()) nextErrors.name = 'Your name is required.'
    if (!nextRoom.trim()) nextErrors.roomId = 'Room ID is required.'
    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(name, roomId)
    setErrors(nextErrors)
    setTouched({ name: true, roomId: true })
    if (Object.keys(nextErrors).length > 0) return
    const trimmedName = name.trim()
    const trimmedRoom = roomId.trim()
    const color = colors[Math.floor(Math.random() * colors.length)]
    onJoin({ name: trimmedName, roomId: trimmedRoom, color })
  }

  const handleGenerateRoom = () => {
    const generated = createRoomId()
    setRoomId(generated)
    setTouched((prev) => ({ ...prev, roomId: true }))
    setErrors(validate(name, generated))
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-5xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="flex flex-col justify-center gap-6 rounded-[24px] border border-white/50 bg-white/80 p-6 shadow-lift backdrop-blur motion-safe:animate-fade-up dark:border-white/10 dark:bg-midnight-900/70 sm:p-8">
          <div>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Realtime studio
            </span>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
              Collaborative Code Editor
            </h1>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
              Spin up a room, pair in real time, and ship together. Invite teammates and keep every
              idea in sync across editors, chat, and live previews.
            </p>
          </div>
          <div className="grid gap-4 rounded-3xl border border-slate-200 bg-white/80 p-5 text-sm text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
            <div className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white dark:bg-white dark:text-slate-900">
                01
              </span>
              <div>
                <p className="font-semibold text-slate-800 dark:text-white">Create a dedicated room</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Use a memorable room ID and share it with your team.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white dark:bg-white dark:text-slate-900">
                02
              </span>
              <div>
                <p className="font-semibold text-slate-800 dark:text-white">Edit together instantly</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Follow cursor presence, previews, and chat in real time.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white dark:bg-white dark:text-slate-900">
                03
              </span>
              <div>
                <p className="font-semibold text-slate-800 dark:text-white">Share instantly</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Generate an invite link to bring new collaborators in seconds.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[24px] border border-white/50 bg-white/85 p-6 shadow-lift backdrop-blur motion-safe:animate-fade-up dark:border-white/10 dark:bg-midnight-900/80 sm:p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Sign up</h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Join a room to start collaborating. Fields marked with * are required.
            </p>
          </div>
          <form className="grid gap-5" onSubmit={handleSubmit} noValidate>
            <label className="grid gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              Your name *
              <input
                value={name}
                onChange={(event) => {
                  setName(event.target.value)
                  if (touched.name) setErrors(validate(event.target.value, roomId))
                }}
                onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
                placeholder="Ada Lovelace"
                autoComplete="name"
                required
                aria-invalid={touched.name && Boolean(errors.name)}
                aria-describedby="name-error"
                className={`w-full rounded-2xl border px-4 py-2 text-sm font-medium outline-none transition focus:ring-2 ${
                  touched.name && errors.name
                    ? 'border-rose-300 bg-rose-50 text-rose-700 focus:ring-rose-200'
                    : 'border-slate-200 bg-white/90 text-slate-800 focus:border-slate-400 focus:ring-slate-200'
                } dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:focus:ring-white/10`}
              />
              {touched.name && errors.name && (
                <span id="name-error" className="text-xs font-medium text-rose-500">
                  {errors.name}
                </span>
              )}
            </label>

            <label className="grid gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              Room ID *
              <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                <input
                  value={roomId}
                  onChange={(event) => {
                    setRoomId(event.target.value)
                    if (touched.roomId) setErrors(validate(name, event.target.value))
                  }}
                  onBlur={() => setTouched((prev) => ({ ...prev, roomId: true }))}
                  placeholder="frontend-summit"
                  autoComplete="off"
                  required
                  aria-invalid={touched.roomId && Boolean(errors.roomId)}
                  aria-describedby="room-error"
                  className={`w-full rounded-2xl border px-4 py-2 text-sm font-medium outline-none transition focus:ring-2 ${
                    touched.roomId && errors.roomId
                      ? 'border-rose-300 bg-rose-50 text-rose-700 focus:ring-rose-200'
                      : 'border-slate-200 bg-white/90 text-slate-800 focus:border-slate-400 focus:ring-slate-200'
                  } dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:focus:ring-white/10`}
                />
                <button
                  type="button"
                  onClick={handleGenerateRoom}
                  className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/10 dark:text-slate-200"
                >
                  Generate ID
                </button>
              </div>
              {touched.roomId && errors.roomId && (
                <span id="room-error" className="text-xs font-medium text-rose-500">
                  {errors.roomId}
                </span>
              )}
            </label>

            <button
              type="submit"
              className="mt-2 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-white dark:text-slate-900"
            >
              Join room
            </button>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              By joining, you agree to keep shared rooms secure and respectful.
            </p>
          </form>
        </section>
      </div>
    </div>
  )
}

export default RoomJoin
