import { useState } from 'react'
import clsx from 'clsx'
import { BlockPalette } from '../palette/BlockPalette'

const TABS = ['Components', 'Library', 'Photos'] as const
type Tab = (typeof TABS)[number]

export function PaletteColumn() {
  const [tab, setTab] = useState<Tab>('Components')

  return (
    <aside className="w-80 shrink-0 border-r border-slate-200 bg-white flex flex-col overflow-hidden">
      {/* ── Tab bar ── */}
      <div className="shrink-0 px-4 py-3">
        <div className="flex rounded-lg bg-slate-100 p-1">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={clsx(
                'flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                tab === t
                  ? 'bg-white text-slate-700 shadow-sm'
                  : 'text-slate-400 hover:text-slate-500',
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* ── Tab content ── */}
      <div className="flex-1 overflow-y-auto">
        {tab === 'Components' && <BlockPalette />}
        {tab === 'Library' && (
          <div className="flex items-center justify-center h-32 text-sm text-slate-400">
            Library coming soon
          </div>
        )}
        {tab === 'Photos' && (
          <div className="flex items-center justify-center h-32 text-sm text-slate-400">
            Photos coming soon
          </div>
        )}
      </div>
    </aside>
  )
}
