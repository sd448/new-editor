import { CheckSquare } from 'lucide-react'

export function TaskListPanel() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <CheckSquare size={15} />
        Task List
      </div>
      <p className="text-xs text-slate-500 leading-relaxed">
        Click the checkboxes in the editor to mark tasks as complete. Press <kbd className="bg-slate-100 border border-slate-200 rounded px-1 text-xs">Enter</kbd> to add a new item.
      </p>
    </div>
  )
}
