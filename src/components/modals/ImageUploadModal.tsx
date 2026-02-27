import { useState, useRef, useCallback } from 'react'
import { Upload } from 'lucide-react'
import clsx from 'clsx'
import { Modal } from './Modal'
import { useModalContext } from '../../store/modalContext'
import { useEditorContext } from '../../store/editorContext'

export function ImageUploadModal() {
  const { closeModal, insertTarget } = useModalContext()
  const { editor } = useEditorContext()
  const [preview, setPreview] = useState<string | null>(null)
  const [filename, setFilename] = useState('')
  const [isDraggingOver, setIsDraggingOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const loadFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return
    setFilename(file.name)
    const reader = new FileReader()
    reader.onload = (e) => setPreview(e.target?.result as string)
    reader.readAsDataURL(file)
  }, [])

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) loadFile(file)
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setIsDraggingOver(false)
    const file = e.dataTransfer.files[0]
    if (file) loadFile(file)
  }

  function handleInsert() {
    if (!preview || !editor) return
    const content = { type: 'image', attrs: { src: preview, alt: filename || 'Image' } }
    if (insertTarget?.replaceRange) {
      editor.chain().focus().insertContentAt(insertTarget.replaceRange, content).run()
    } else if (insertTarget) {
      editor.chain().focus().insertContentAt(insertTarget.pos, content).run()
    }
    closeModal()
  }

  return (
    <Modal title="Insert image" onClose={closeModal}>
      {/* Drop zone / preview */}
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDraggingOver(true) }}
        onDragLeave={() => setIsDraggingOver(false)}
        onDrop={handleDrop}
        onClick={() => !preview && fileInputRef.current?.click()}
        className={clsx(
          'rounded-xl border-2 border-dashed transition-all',
          preview
            ? 'border-transparent overflow-hidden'
            : clsx(
                'flex flex-col items-center justify-center px-6 py-14 cursor-pointer',
                isDraggingOver
                  ? 'border-indigo-400 bg-indigo-50'
                  : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50',
              ),
        )}
      >
        {preview ? (
          <img
            src={preview}
            alt={filename}
            className="w-full max-h-64 object-contain rounded-xl"
          />
        ) : (
          <>
            <Upload size={28} className="text-slate-300 mb-3" />
            <p className="text-sm font-medium text-slate-600">Drop an image here</p>
            <p className="text-xs text-slate-400 mt-1">or click to browse your computer</p>
            <p className="text-xs text-slate-300 mt-3">PNG, JPG, GIF, WebP, SVG</p>
          </>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      {preview && (
        <button
          onClick={() => fileInputRef.current?.click()}
          className="mt-3 w-full text-center text-xs text-slate-400 hover:text-slate-600 transition-colors"
        >
          Replace image
        </button>
      )}

      <div className="flex gap-2 mt-5 pt-4 border-t border-slate-100">
        <button
          onClick={closeModal}
          className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={handleInsert}
          disabled={!preview}
          className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Insert image
        </button>
      </div>
    </Modal>
  )
}
