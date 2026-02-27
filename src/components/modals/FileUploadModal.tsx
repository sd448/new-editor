import { useRef, useState } from 'react'
import { Upload, Paperclip } from 'lucide-react'
import { Modal } from './Modal'
import { useModalContext } from '../../store/modalContext'
import { useEditorContext } from '../../store/editorContext'

export function FileUploadModal() {
  const { closeModal, insertTarget } = useModalContext()
  const { editor } = useEditorContext()
  const [filename, setFilename] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) setFilename(file.name)
  }

  function handleInsert() {
    if (!filename || !editor) return
    const content = {
      type: 'paragraph',
      content: [{ type: 'text', text: `📎 ${filename}` }],
    }
    if (insertTarget?.replaceRange) {
      editor.chain().focus().insertContentAt(insertTarget.replaceRange, content).run()
    } else if (insertTarget) {
      editor.chain().focus().insertContentAt(insertTarget.pos, content).run()
    }
    closeModal()
  }

  return (
    <Modal title="Attach file" onClose={closeModal}>
      <div
        onClick={() => fileInputRef.current?.click()}
        className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-200 px-6 py-14 cursor-pointer hover:border-indigo-300 hover:bg-slate-50 transition-all"
      >
        {filename ? (
          <>
            <Paperclip size={28} className="text-indigo-400" />
            <p className="text-sm font-medium text-slate-700">{filename}</p>
            <p className="text-xs text-slate-400">Click to replace</p>
          </>
        ) : (
          <>
            <Upload size={28} className="text-slate-300" />
            <p className="text-sm font-medium text-slate-600">Browse your computer</p>
            <p className="text-xs text-slate-400">Any file type supported</p>
          </>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={handleFileChange}
      />

      <div className="flex gap-2 mt-5 pt-4 border-t border-slate-100">
        <button
          onClick={closeModal}
          className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={handleInsert}
          disabled={!filename}
          className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Attach file
        </button>
      </div>
    </Modal>
  )
}
