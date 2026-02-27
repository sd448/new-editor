import { MousePointerClick } from 'lucide-react'

export function EmptyPanel() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12 px-4 text-center">
      <MousePointerClick size={28} className="text-slate-300" />
      <p className="text-sm text-slate-400">
        Click inside a block in the editor to see its formatting options here.
      </p>
    </div>
  )
}
