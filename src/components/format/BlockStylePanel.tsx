import clsx from 'clsx'
import { useEditorContext } from '../../store/editorContext'
import { useNodeAttributes } from '../../hooks/useNodeAttributes'
import { ColorSwatches } from '../ui/ColorSwatches'

// ── Colour palettes ──────────────────────────────────────────────────────────

const BG_COLORS = [
  { label: 'None',       value: null },
  { label: 'Light gray', value: '#f8fafc' },
  { label: 'Rose',       value: '#fff1f2' },
  { label: 'Orange',     value: '#fff7ed' },
  { label: 'Yellow',     value: '#fefce8' },
  { label: 'Green',      value: '#f0fdf4' },
  { label: 'Sky',        value: '#f0f9ff' },
  { label: 'Blue',       value: '#eff6ff' },
  { label: 'Purple',     value: '#faf5ff' },
  { label: 'Pink',       value: '#fdf2f8' },
]

const BORDER_COLORS = [
  { label: 'None',   value: null },
  { label: 'Slate',  value: '#94a3b8' },
  { label: 'Rose',   value: '#fb7185' },
  { label: 'Orange', value: '#fb923c' },
  { label: 'Amber',  value: '#fbbf24' },
  { label: 'Green',  value: '#4ade80' },
  { label: 'Sky',    value: '#38bdf8' },
  { label: 'Blue',   value: '#60a5fa' },
  { label: 'Violet', value: '#a78bfa' },
  { label: 'Pink',   value: '#f472b6' },
]

// ── Corner radius presets ────────────────────────────────────────────────────

const RADII: { label: string; value: number | null }[] = [
  { label: 'None',   value: null },
  { label: 'Small',  value: 4    },
  { label: 'Medium', value: 8    },
  { label: 'Large',  value: 16   },
]

// ── Component ────────────────────────────────────────────────────────────────

interface BlockStylePanelProps {
  /** Tiptap node type name, e.g. 'paragraph', 'heading', 'bulletList' */
  nodeType: string
}

export function BlockStylePanel({ nodeType }: BlockStylePanelProps) {
  const { editor } = useEditorContext()
  // Live-updating attributes — re-renders whenever the editor emits update/selectionUpdate
  const attrs = useNodeAttributes(editor, nodeType)

  if (!editor) return null

  const setAttr = (key: string, value: unknown) =>
    editor.chain().focus().updateAttributes(nodeType, { [key]: value }).run()

  const currentRadius: number | null = (attrs.borderRadius as number | null) ?? null

  return (
    <div className="flex flex-col gap-4">

      {/* Section heading */}
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Block</p>

      <ColorSwatches
        label="Background"
        colors={BG_COLORS}
        value={(attrs.backgroundColor as string | null) ?? null}
        onChange={v => setAttr('backgroundColor', v)}
      />

      <ColorSwatches
        label="Border"
        colors={BORDER_COLORS}
        value={(attrs.borderColor as string | null) ?? null}
        onChange={v => setAttr('borderColor', v)}
      />

      {/* Corner radius */}
      <div>
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
          Corner Radius
        </label>
        <div className="mt-1 flex gap-1">
          {RADII.map(r => {
            const isActive =
              r.value === null
                ? currentRadius === null
                : currentRadius === r.value
            return (
              <button
                key={r.label}
                onClick={() =>
                  setAttr('borderRadius', isActive ? null : r.value)
                }
                className={clsx(
                  'flex-1 py-1 text-xs rounded transition-colors cursor-pointer font-medium',
                  isActive
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200',
                )}
              >
                {r.label}
              </button>
            )
          })}
        </div>
      </div>

    </div>
  )
}
