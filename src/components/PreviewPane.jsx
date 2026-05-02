import { useMemo } from 'react'

const PreviewPane = ({ files }) => {
  const srcDoc = useMemo(() => {
    const closeScript = '</' + 'script>'
    return `<!doctype html>
<html>
  <head>
    <meta charset="UTF-8" />
    <style>${files.css}</style>
  </head>
  <body>
    ${files.html}
    <script>${files.js}${closeScript}
  </body>
</html>`
  }, [files])

  const handleDownload = () => {
    const blob = new Blob([srcDoc], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'preview.html'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  const handleOpen = () => {
    const blob = new Blob([srcDoc], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    window.open(url, '_blank', 'noopener,noreferrer')
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="rounded-[24px] border border-white/40 bg-white/80 p-5 shadow-lift backdrop-blur motion-safe:animate-fade-up dark:border-white/10 dark:bg-midnight-900/70">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Preview
        </h3>
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400 dark:text-slate-500">
            Live render
          </span>
          <button
            type="button"
            onClick={handleOpen}
            className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-500 transition hover:text-slate-700 dark:border-white/10 dark:text-slate-300"
          >
            Open tab
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-500 transition hover:text-slate-700 dark:border-white/10 dark:text-slate-300"
          >
            Download HTML
          </button>
        </div>
      </div>
      <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-white">
        <iframe
          title="preview"
          className="h-48 w-full sm:h-60"
          sandbox="allow-scripts"
          srcDoc={srcDoc}
        />
      </div>
    </div>
  )
}

export default PreviewPane
