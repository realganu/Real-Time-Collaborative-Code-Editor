import { useEffect, useRef, useState } from 'react'

const ChatPanel = ({ messages, onSend, onClear }) => {
  const [text, setText] = useState('')
  const messagesRef = useRef(null)

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onSend(trimmed)
    setText('')
  }
  const isDisabled = text.trim().length === 0

  useEffect(() => {
    if (!messagesRef.current) return
    messagesRef.current.scrollTop = messagesRef.current.scrollHeight
  }, [messages.length])

  return (
    <div className="flex h-full flex-col rounded-[24px] border border-white/40 bg-white/80 p-5 shadow-lift backdrop-blur motion-safe:animate-fade-up dark:border-white/10 dark:bg-midnight-900/70">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Team chat
        </h3>
        <div className="flex items-center gap-3 text-xs text-slate-400 dark:text-slate-500">
          <span>{messages.length} messages</span>
          <button
            type="button"
            onClick={onClear}
            className="rounded-full border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-500 transition hover:text-slate-700 dark:border-white/10 dark:text-slate-300"
          >
            Clear
          </button>
        </div>
      </div>
      <div
        ref={messagesRef}
        className="mt-4 flex max-h-60 flex-1 flex-col gap-4 overflow-y-auto pr-1"
        role="log"
        aria-live="polite"
        aria-relevant="additions"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className="rounded-2xl border border-slate-200 bg-white/80 p-3 text-sm text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold" style={{ color: message.color }}>
                {message.user}
              </span>
              <span className="text-xs text-slate-400 dark:text-slate-500">
                {message.time}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {message.text}
            </p>
          </div>
        ))}
        {messages.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white/60 px-4 py-6 text-sm text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
            No messages yet. Start the conversation.
          </div>
        )}
      </div>
      <form className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto]" onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Say something to the room"
          aria-label="Message"
          className="w-full rounded-2xl border border-slate-200 bg-white/80 px-4 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 dark:border-white/10 dark:bg-white/10 dark:text-slate-100 dark:focus:border-white/20 dark:focus:ring-white/10"
        />
        <button
          type="submit"
          disabled={isDisabled}
          className="rounded-2xl bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-900"
        >
          Send
        </button>
      </form>
    </div>
  )
}

export default ChatPanel
