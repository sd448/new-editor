import { AlignLeft } from 'lucide-react'
import { AlignmentButtons } from './AlignmentButtons'

export function ParagraphPanel() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <AlignLeft size={15} />
        Paragraph
      </div>

      <AlignmentButtons />
    </div>
  )
}
