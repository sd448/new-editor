import { FormatPanel } from '../format/FormatPanel'
import { Settings2 } from 'lucide-react'

export function FormatColumn() {
  return (
    <aside className="w-64 shrink-0 border-l border-slate-200 bg-slate-50 flex flex-col overflow-hidden">
      <div className="shrink-0 border-b border-slate-200 px-4 py-2.5 flex items-center gap-2">
        <Settings2 size={13} className="text-slate-400" />
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Format</span>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <FormatPanel />
      </div>
    </aside>
  )
}
