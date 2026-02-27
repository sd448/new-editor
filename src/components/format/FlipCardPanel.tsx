import { useEditorContext } from '../../store/editorContext'
import { useNodeAttributes } from '../../hooks/useNodeAttributes'

export function FlipCardPanel() {
  const { editor } = useEditorContext()
  const attrs = useNodeAttributes(editor, 'flipCard')

  if (!editor) return null

  const minHeight = (attrs.minHeight as number) ?? 160
  const activeFace = (attrs.activeFace as string) ?? 'front'

  const setMinHeight = (v: number) =>
    editor.chain().focus().updateAttributes('flipCard', { minHeight: v }).run()

  const flip = () =>
    editor.chain().focus().updateAttributes('flipCard', {
      activeFace: activeFace === 'front' ? 'back' : 'front',
    }).run()

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Flip Card</p>

      {/* Active face indicator + flip button */}
      <div>
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
          Active Face
        </label>
        <div className="mt-1 flex items-center gap-2">
          <span className="text-sm font-medium text-slate-700 capitalize">{activeFace}</span>
          <button
            onClick={flip}
            className="ml-auto px-3 py-1 text-xs font-medium rounded bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition-colors cursor-pointer"
          >
            Flip →
          </button>
        </div>
      </div>

      {/* Min height */}
      <div>
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
          Min Height — {minHeight}px
        </label>
        <input
          type="range"
          min={80}
          max={400}
          step={8}
          value={minHeight}
          onChange={e => setMinHeight(Number(e.target.value))}
          className="mt-1 w-full accent-indigo-500"
        />
        <div className="flex justify-between text-xs text-slate-400 mt-0.5">
          <span>80px</span>
          <span>400px</span>
        </div>
      </div>
    </div>
  )
}
