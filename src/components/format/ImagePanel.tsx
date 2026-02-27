import { Image as ImageIcon } from 'lucide-react'
import { AlignmentButtons } from './AlignmentButtons'
import { useEditorContext } from '../../store/editorContext'
import { useState, useEffect } from 'react'

interface ImagePanelProps {
  src: string
  alt: string
}

export function ImagePanel({ src, alt }: ImagePanelProps) {
  const { editor } = useEditorContext()
  const [altText, setAltText] = useState(alt)

  // Sync if selection changes to different image
  useEffect(() => {
    setAltText(alt)
  }, [alt])

  const applyAlt = () => {
    editor?.chain().focus().updateAttributes('image', { alt: altText }).run()
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <ImageIcon size={15} />
        Image
      </div>

      {src && (
        <div className="rounded-md overflow-hidden border border-slate-200">
          <img src={src} alt={alt} className="w-full object-cover" style={{ maxHeight: 80 }} />
        </div>
      )}

      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Alt text</label>
        <div className="flex gap-1.5">
          <input
            type="text"
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            onBlur={applyAlt}
            onKeyDown={(e) => e.key === 'Enter' && applyAlt()}
            placeholder="Describe the image..."
            className="flex-1 rounded-md border border-slate-200 px-2.5 py-1.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
      </div>

      <AlignmentButtons />
    </div>
  )
}
