import { useState, useRef } from 'react'
import { Link, Upload } from 'lucide-react'
import clsx from 'clsx'
import { Modal } from './Modal'
import { useModalContext } from '../../store/modalContext'
import { useEditorContext } from '../../store/editorContext'

type Tab = 'url' | 'upload'

function extractYouTubeId(url: string): string | null {
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/)
  return m ? m[1] : null
}

export function VideoModal() {
  const { closeModal, insertTarget } = useModalContext()
  const { editor } = useEditorContext()
  const [tab, setTab] = useState<Tab>('url')
  const [url, setUrl] = useState('')
  const [filename, setFilename] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const ytId = extractYouTubeId(url)
  const thumbnailUrl = ytId ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` : null

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) setFilename(file.name)
  }

  function doInsert(content: Record<string, unknown>) {
    if (!editor) return
    if (insertTarget?.replaceRange) {
      editor.chain().focus().insertContentAt(insertTarget.replaceRange, content).run()
    } else if (insertTarget) {
      editor.chain().focus().insertContentAt(insertTarget.pos, content).run()
    }
    closeModal()
  }

  function handleInsertUrl() {
    if (!url.trim()) return
    if (thumbnailUrl) {
      // YouTube — insert thumbnail with a visual play indicator
      doInsert({ type: 'image', attrs: { src: thumbnailUrl, alt: `▶ ${url}` } })
    } else {
      doInsert({ type: 'paragraph', content: [{ type: 'text', text: `▶ ${url.trim()}` }] })
    }
  }

  function handleInsertFile() {
    if (!filename) return
    doInsert({ type: 'paragraph', content: [{ type: 'text', text: `▶ ${filename}` }] })
  }

  const tabs = [
    { id: 'url' as Tab, label: 'Paste URL', Icon: Link },
    { id: 'upload' as Tab, label: 'Upload file', Icon: Upload },
  ]

  return (
    <Modal title="Insert video" onClose={closeModal}>
      {/* Tab switcher */}
      <div className="flex gap-1 mb-5 p-1 bg-slate-100 rounded-lg">
        {tabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={clsx(
              'flex-1 flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-all',
              tab === id
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-700',
            )}
          >
            <Icon size={12} />
            {label}
          </button>
        ))}
      </div>

      {/* URL tab */}
      {tab === 'url' && (
        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              YouTube, Vimeo, or any video URL
            </label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleInsertUrl()}
              placeholder="https://www.youtube.com/watch?v=…"
              autoFocus
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* YouTube thumbnail preview */}
          {thumbnailUrl && (
            <div className="relative rounded-xl overflow-hidden border border-slate-200 aspect-video">
              <img
                src={thumbnailUrl}
                alt="Video thumbnail"
                className="w-full h-full object-cover"
              />
              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-black/60 flex items-center justify-center">
                  <div className="w-0 h-0 border-y-[9px] border-y-transparent border-l-[16px] border-l-white ml-1" />
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-2 pt-2 border-t border-slate-100">
            <button
              onClick={closeModal}
              className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleInsertUrl}
              disabled={!url.trim()}
              className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Insert video
            </button>
          </div>
        </div>
      )}

      {/* Upload tab */}
      {tab === 'upload' && (
        <div className="flex flex-col gap-4">
          <div
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-200 px-6 py-14 cursor-pointer hover:border-indigo-300 hover:bg-slate-50 transition-all"
          >
            <Upload size={28} className="text-slate-300" />
            {filename ? (
              <>
                <p className="text-sm font-medium text-slate-700">{filename}</p>
                <p className="text-xs text-slate-400">Click to replace</p>
              </>
            ) : (
              <>
                <p className="text-sm font-medium text-slate-600">Browse video file</p>
                <p className="text-xs text-slate-400">MP4, MOV, WebM, AVI</p>
              </>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            className="hidden"
            onChange={handleFileChange}
          />

          <div className="flex gap-2 pt-2 border-t border-slate-100">
            <button
              onClick={closeModal}
              className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleInsertFile}
              disabled={!filename}
              className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Insert video
            </button>
          </div>
        </div>
      )}
    </Modal>
  )
}
