import { useState } from 'react'
import { Search } from 'lucide-react'
import { Modal } from './Modal'
import { useModalContext } from '../../store/modalContext'
import { useEditorContext } from '../../store/editorContext'

// Placeholder GIF grid — replace seeds with real Giphy API results when ready
const PLACEHOLDER_GIFS = Array.from({ length: 12 }, (_, i) => ({
  id: `gif-${i}`,
  url: `https://picsum.photos/seed/${i + 20}/320/240`,
  title: `GIF ${i + 1}`,
}))

export function GifModal() {
  const { closeModal, insertTarget } = useModalContext()
  const { editor } = useEditorContext()
  const [query, setQuery] = useState('')

  function handleSelect(url: string, title: string) {
    if (!editor) return
    const content = { type: 'image', attrs: { src: url, alt: title } }
    if (insertTarget?.replaceRange) {
      editor.chain().focus().insertContentAt(insertTarget.replaceRange, content).run()
    } else if (insertTarget) {
      editor.chain().focus().insertContentAt(insertTarget.pos, content).run()
    }
    closeModal()
  }

  return (
    <Modal title="Insert GIF" onClose={closeModal} maxWidth="max-w-xl">
      {/* Search */}
      <div className="relative mb-4">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search GIFs…"
          autoFocus
          className="w-full rounded-lg border border-slate-200 pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      <p className="text-xs text-center text-slate-400 mb-4">
        Giphy integration coming soon — click any tile to insert
      </p>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-2">
        {PLACEHOLDER_GIFS.map((gif) => (
          <button
            key={gif.id}
            onClick={() => handleSelect(gif.url, gif.title)}
            className="aspect-video rounded-lg overflow-hidden border border-slate-200 hover:border-indigo-400 hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <img
              src={gif.url}
              alt={gif.title}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </Modal>
  )
}
