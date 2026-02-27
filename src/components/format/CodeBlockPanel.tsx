import { Code } from 'lucide-react'
import { Select } from '../ui/Select'
import { useEditorContext } from '../../store/editorContext'

const LANGUAGES = [
  'plaintext', 'javascript', 'typescript', 'jsx', 'tsx',
  'python', 'rust', 'go', 'java', 'c', 'cpp', 'csharp',
  'css', 'html', 'json', 'yaml', 'toml', 'bash', 'shell',
  'sql', 'graphql', 'markdown', 'php', 'ruby', 'swift', 'kotlin',
].map((l) => ({ value: l, label: l }))

interface CodeBlockPanelProps {
  language: string
}

export function CodeBlockPanel({ language }: CodeBlockPanelProps) {
  const { editor } = useEditorContext()

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <Code size={15} />
        Code Block
      </div>

      <Select
        label="Language"
        value={language}
        options={LANGUAGES}
        onChange={(lang) =>
          editor?.chain().focus().updateAttributes('codeBlock', { language: lang }).run()
        }
      />
    </div>
  )
}
