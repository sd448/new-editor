import { Minus } from 'lucide-react'

export function HorizontalRulePanel() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <Minus size={15} />
        Divider
      </div>
      <p className="text-xs text-slate-500 leading-relaxed">
        A horizontal rule that separates sections of content.
      </p>
    </div>
  )
}
