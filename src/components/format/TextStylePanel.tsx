import clsx from 'clsx'
import { useEditorContext } from '../../store/editorContext'
import { useNodeAttributes } from '../../hooks/useNodeAttributes'
import { ColorSwatches } from '../ui/ColorSwatches'

// ── Text colour palette ──────────────────────────────────────────────────────

const TEXT_COLORS = [
  { label: 'Default', value: null },
  { label: 'Slate',   value: '#334155' },
  { label: 'Rose',    value: '#e11d48' },
  { label: 'Orange',  value: '#ea580c' },
  { label: 'Amber',   value: '#b45309' },
  { label: 'Green',   value: '#15803d' },
  { label: 'Sky',     value: '#0284c7' },
  { label: 'Blue',    value: '#1d4ed8' },
  { label: 'Violet',  value: '#6d28d9' },
  { label: 'Pink',    value: '#be185d' },
]

// ── Text decoration options ──────────────────────────────────────────────────

type DecorationValue = 'bold' | 'italic' | 'underline' | 'strikethrough' | null

const DECORATIONS: {
  value: DecorationValue
  label: string
  title: string
  previewStyle?: React.CSSProperties
}[] = [
  { value: null,            label: 'N', title: 'Normal' },
  { value: 'bold',         label: 'B', title: 'Bold',          previewStyle: { fontWeight: 700 } },
  { value: 'italic',       label: 'I', title: 'Italic',        previewStyle: { fontStyle: 'italic' } },
  { value: 'underline',    label: 'U', title: 'Underline',     previewStyle: { textDecoration: 'underline' } },
  { value: 'strikethrough',label: 'S', title: 'Strikethrough', previewStyle: { textDecoration: 'line-through' } },
]

// ── Font family options ──────────────────────────────────────────────────────

type FontValue = 'serif' | 'mono' | 'bold' | null

const FONTS: {
  value: FontValue
  label: string
  previewStyle?: React.CSSProperties
}[] = [
  { value: null,    label: 'Default' },
  { value: 'serif', label: 'Serif',   previewStyle: { fontFamily: "Georgia, 'Times New Roman', serif" } },
  { value: 'mono',  label: 'Mono',    previewStyle: { fontFamily: 'ui-monospace, Menlo, monospace', fontSize: '11px' } },
  { value: 'bold',  label: 'Bold',    previewStyle: { fontWeight: 700, letterSpacing: '-0.02em' } },
]

// ── Component ────────────────────────────────────────────────────────────────

interface TextStylePanelProps {
  /** Tiptap node type name, e.g. 'paragraph', 'heading', 'bulletList' */
  nodeType: string
}

export function TextStylePanel({ nodeType }: TextStylePanelProps) {
  const { editor } = useEditorContext()
  // Live-updating attributes — re-renders whenever the editor emits update/selectionUpdate
  const attrs = useNodeAttributes(editor, nodeType)

  if (!editor) return null

  const setAttr = (key: string, value: unknown) =>
    editor.chain().focus().updateAttributes(nodeType, { [key]: value }).run()

  const currentDecoration: DecorationValue = (attrs.textDecoration as DecorationValue) ?? null
  const currentFont: FontValue = (attrs.fontFamily as FontValue) ?? null

  return (
    <div className="flex flex-col gap-4">

      {/* Section heading */}
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Text</p>

      {/* Text colour */}
      <ColorSwatches
        label="Color"
        colors={TEXT_COLORS}
        value={(attrs.textColor as string | null) ?? null}
        onChange={v => setAttr('textColor', v)}
      />

      {/* Decoration */}
      <div>
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
          Decoration
        </label>
        <div className="mt-1 flex gap-1">
          {DECORATIONS.map(d => {
            const isActive = d.value === currentDecoration
            return (
              <button
                key={d.title}
                title={d.title}
                onClick={() => setAttr('textDecoration', isActive ? null : d.value)}
                className={clsx(
                  'flex-1 py-1 text-xs rounded transition-colors cursor-pointer',
                  isActive
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200',
                )}
                style={d.previewStyle}
              >
                {d.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Font family */}
      <div>
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
          Font
        </label>
        <div className="mt-1 grid grid-cols-2 gap-1">
          {FONTS.map(f => {
            const isActive = f.value === currentFont
            return (
              <button
                key={f.label}
                onClick={() => setAttr('fontFamily', isActive ? null : f.value)}
                className={clsx(
                  'py-1.5 text-xs rounded transition-colors cursor-pointer',
                  isActive
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200',
                )}
                style={f.previewStyle}
              >
                {f.label}
              </button>
            )
          })}
        </div>
      </div>

    </div>
  )
}
