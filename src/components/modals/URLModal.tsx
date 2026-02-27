import { useState } from 'react'
import { Link as LinkIcon } from 'lucide-react'
import clsx from 'clsx'
import { Modal } from './Modal'
import { useModalContext } from '../../store/modalContext'
import { useEditorContext } from '../../store/editorContext'

type DisplayMode = 'inline' | 'tile' | 'card'

interface OGData {
  title: string
  description: string | null
  image: string | null
  domain: string
  favicon: string
}

function getDomain(url: string): string {
  try { return new URL(url).hostname } catch { return url }
}

function normaliseUrl(raw: string): string {
  const t = raw.trim()
  return t.startsWith('http') ? t : `https://${t}`
}

async function fetchOGData(url: string): Promise<OGData> {
  const domain = getDomain(url)
  const favicon = `https://www.google.com/s2/favicons?domain=${domain}&sz=32`
  try {
    const res = await fetch(`https://api.microlink.io/?url=${encodeURIComponent(url)}`)
    const json = await res.json()
    if (json.status === 'success') {
      return {
        title: json.data.title || domain,
        description: json.data.description || null,
        image: json.data.image?.url || null,
        domain,
        favicon,
      }
    }
  } catch { /* fall through to default */ }
  return { title: domain, description: null, image: null, domain, favicon }
}

export function URLModal() {
  const { closeModal, insertTarget } = useModalContext()
  const { editor } = useEditorContext()
  const [url, setUrl] = useState('')
  const [ogData, setOGData] = useState<OGData | null>(null)
  const [loading, setLoading] = useState(false)
  const [displayMode, setDisplayMode] = useState<DisplayMode>('tile')

  const fullUrl = url.trim() ? normaliseUrl(url) : ''
  const previewDomain = fullUrl ? getDomain(fullUrl) : ''
  const previewFavicon = previewDomain
    ? `https://www.google.com/s2/favicons?domain=${previewDomain}&sz=32`
    : null

  async function handleFetch() {
    if (!fullUrl) return
    setLoading(true)
    try {
      const data = await fetchOGData(fullUrl)
      setOGData(data)
    } finally {
      setLoading(false)
    }
  }

  function buildContent(): Record<string, unknown> | Record<string, unknown>[] {
    const title = ogData?.title || previewDomain || fullUrl
    const domain = ogData?.domain || previewDomain
    const linkMark = { type: 'link', attrs: { href: fullUrl, target: '_blank' } }

    if (displayMode === 'inline') {
      return {
        type: 'paragraph',
        content: [{ type: 'text', text: title, marks: [linkMark] }],
      }
    }

    if (displayMode === 'tile') {
      return {
        type: 'paragraph',
        content: [
          { type: 'text', text: '🔗 ' },
          { type: 'text', text: title, marks: [linkMark, { type: 'bold' }] },
          { type: 'text', text: `  —  ${domain}` },
        ],
      }
    }

    // Card: image (if any) + bold title + description + domain footer
    const nodes: Record<string, unknown>[] = []
    if (ogData?.image) {
      nodes.push({ type: 'image', attrs: { src: ogData.image, alt: title } })
    }
    nodes.push({
      type: 'paragraph',
      content: [{ type: 'text', text: title, marks: [{ type: 'bold' }, linkMark] }],
    })
    if (ogData?.description) {
      nodes.push({
        type: 'paragraph',
        content: [{ type: 'text', text: ogData.description }],
      })
    }
    nodes.push({
      type: 'paragraph',
      content: [{ type: 'text', text: `🔗 ${domain}` }],
    })
    return nodes
  }

  function handleInsert() {
    if (!editor || !fullUrl) return
    const content = buildContent()
    if (insertTarget?.replaceRange) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      editor.chain().focus().insertContentAt(insertTarget.replaceRange, content as any).run()
    } else if (insertTarget) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      editor.chain().focus().insertContentAt(insertTarget.pos, content as any).run()
    }
    closeModal()
  }

  const displayOptions: { mode: DisplayMode; label: string; description: string }[] = [
    { mode: 'inline', label: 'Inline link',  description: 'Hyperlinked text inside a paragraph' },
    { mode: 'tile',   label: 'Tile',         description: 'Favicon · title · domain on one line' },
    { mode: 'card',   label: 'Card',         description: 'Rich preview with image, title, and description' },
  ]

  return (
    <Modal title="Insert URL" onClose={closeModal}>
      {/* URL input + fetch */}
      <div className="flex gap-2 mb-5">
        <div className="relative flex-1">
          <LinkIcon
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
          <input
            type="url"
            value={url}
            onChange={(e) => { setUrl(e.target.value); setOGData(null) }}
            onKeyDown={(e) => e.key === 'Enter' && handleFetch()}
            placeholder="https://example.com"
            autoFocus
            className="w-full rounded-lg border border-slate-200 pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <button
          onClick={handleFetch}
          disabled={!fullUrl || loading}
          className="rounded-lg bg-slate-100 hover:bg-slate-200 px-4 py-2 text-sm font-medium text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
        >
          {loading ? 'Fetching…' : 'Fetch info'}
        </button>
      </div>

      {/* OG info strip — visible once data is fetched */}
      {ogData && (
        <div className="flex items-center gap-2 mb-4 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
          <img src={ogData.favicon} alt="" className="w-5 h-5 rounded-sm shrink-0" />
          <div className="min-w-0">
            <p className="text-xs font-semibold text-slate-700 truncate">{ogData.title}</p>
            <p className="text-xs text-slate-400 truncate">{ogData.domain}</p>
          </div>
          {ogData.image && (
            <img
              src={ogData.image}
              alt=""
              className="w-10 h-7 rounded object-cover shrink-0 ml-auto border border-slate-100"
            />
          )}
        </div>
      )}

      {/* Display mode selection */}
      <div className="mb-5">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2">
          Display as
        </p>
        <div className="flex flex-col gap-2">
          {displayOptions.map(({ mode, label, description }) => (
            <button
              key={mode}
              onClick={() => setDisplayMode(mode)}
              className={clsx(
                'w-full text-left rounded-xl border p-3 transition-all',
                displayMode === mode
                  ? 'border-indigo-400 bg-indigo-50/60 ring-1 ring-indigo-300'
                  : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50',
              )}
            >
              {/* Option header */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <p className="text-xs font-semibold text-slate-700">{label}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{description}</p>
                </div>
                <div
                  className={clsx(
                    'w-4 h-4 rounded-full border-2 shrink-0 mt-0.5 transition-colors',
                    displayMode === mode
                      ? 'border-indigo-500 bg-indigo-500'
                      : 'border-slate-300',
                  )}
                />
              </div>

              {/* Preview */}
              <div className="rounded-lg border border-slate-100 bg-white px-3 py-2">
                {mode === 'inline' && (
                  <span className="text-xs text-indigo-600 underline underline-offset-2">
                    {ogData?.title || previewDomain || 'Page title'}
                  </span>
                )}

                {mode === 'tile' && (
                  <div className="flex items-center gap-1.5">
                    {previewFavicon && (
                      <img
                        src={previewFavicon}
                        alt=""
                        className="w-3.5 h-3.5 rounded-sm shrink-0"
                      />
                    )}
                    <span className="text-xs font-semibold text-slate-700 truncate">
                      {ogData?.title || previewDomain || 'Page title'}
                    </span>
                    <span className="text-xs text-slate-400 shrink-0">
                      — {ogData?.domain || previewDomain || 'domain.com'}
                    </span>
                  </div>
                )}

                {mode === 'card' && (
                  <div className="flex gap-2">
                    {ogData?.image ? (
                      <img
                        src={ogData.image}
                        alt=""
                        className="w-14 h-9 rounded object-cover shrink-0"
                      />
                    ) : (
                      <div className="w-14 h-9 rounded bg-slate-100 shrink-0 flex items-center justify-center">
                        {previewFavicon && (
                          <img src={previewFavicon} alt="" className="w-5 h-5" />
                        )}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-700 truncate">
                        {ogData?.title || previewDomain || 'Page title'}
                      </p>
                      <p className="text-xs text-slate-400 truncate">
                        {ogData?.description || 'Page description from the website'}
                      </p>
                      <p className="text-xs text-slate-300 truncate mt-0.5">
                        🔗 {ogData?.domain || previewDomain || 'domain.com'}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-4 border-t border-slate-100">
        <button
          onClick={closeModal}
          className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={handleInsert}
          disabled={!fullUrl}
          className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Insert
        </button>
      </div>
    </Modal>
  )
}
