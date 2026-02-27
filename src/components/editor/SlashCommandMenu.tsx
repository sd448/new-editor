import { forwardRef, useEffect, useImperativeHandle, useState } from 'react'
import {
  Heading1, Heading2, Heading3, Heading4, Heading5, Heading6,
  AlignLeft, Quote, Code, List, ListOrdered, CheckSquare,
  Minus, Image, Table, type LucideIcon,
} from 'lucide-react'
import type { BlockDefinition } from '../palette/blockDefinitions'
import clsx from 'clsx'

const ICON_MAP: Record<string, LucideIcon> = {
  Heading1, Heading2, Heading3, Heading4, Heading5, Heading6,
  AlignLeft, Quote, Code, List, ListOrdered, CheckSquare,
  Minus, Image, Table,
}

export interface SlashCommandMenuRef {
  onKeyDown: (event: KeyboardEvent) => boolean
}

interface SlashCommandMenuProps {
  items: BlockDefinition[]
  command: (item: BlockDefinition) => void
}

export const SlashCommandMenu = forwardRef<SlashCommandMenuRef, SlashCommandMenuProps>(
  ({ items, command }, ref) => {
    const [selectedIndex, setSelectedIndex] = useState(0)

    // Reset selection when items change (query filtering)
    useEffect(() => setSelectedIndex(0), [items])

    useImperativeHandle(ref, () => ({
      onKeyDown(event: KeyboardEvent) {
        if (event.key === 'ArrowUp') {
          setSelectedIndex((i) => (i - 1 + items.length) % items.length)
          return true
        }
        if (event.key === 'ArrowDown') {
          setSelectedIndex((i) => (i + 1) % items.length)
          return true
        }
        if (event.key === 'Enter') {
          if (items[selectedIndex]) command(items[selectedIndex])
          return true
        }
        return false
      },
    }))

    if (items.length === 0) {
      return (
        <div className="slash-menu">
          <div className="px-3 py-2 text-xs text-slate-400">No results</div>
        </div>
      )
    }

    return (
      <div className="slash-menu">
        <div className="px-2 pb-1 pt-1.5">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Blocks</span>
        </div>
        {items.map((item, index) => {
          const Icon = ICON_MAP[item.iconName]
          return (
            <button
              key={item.id}
              className={clsx(
                'slash-menu-item',
                index === selectedIndex && 'slash-menu-item--active',
              )}
              onMouseEnter={() => setSelectedIndex(index)}
              onClick={() => command(item)}
            >
              <span className="slash-menu-item__icon">
                {Icon && <Icon size={14} />}
              </span>
              <span className="slash-menu-item__label">{item.label}</span>
              <span className="slash-menu-item__desc">{item.description}</span>
            </button>
          )
        })}
      </div>
    )
  },
)

SlashCommandMenu.displayName = 'SlashCommandMenu'
