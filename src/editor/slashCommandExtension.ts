import { Extension } from '@tiptap/core'
import { Suggestion, type SuggestionProps, type SuggestionKeyDownProps } from '@tiptap/suggestion'
import { createRoot, type Root } from 'react-dom/client'
import { createElement, createRef } from 'react'
import { SlashCommandMenu, type SlashCommandMenuRef } from '../components/editor/SlashCommandMenu'
import { BLOCK_DEFINITIONS, type BlockDefinition } from '../components/palette/blockDefinitions'

export const SlashCommand = Extension.create({
  name: 'slashCommand',

  addProseMirrorPlugins() {
    return [
      Suggestion<BlockDefinition, BlockDefinition>({
        editor: this.editor,
        char: '/',
        startOfLine: false,
        allowSpaces: false,
        allowedPrefixes: null,

        items({ query }: { query: string }) {
          const q = query.toLowerCase()
          return BLOCK_DEFINITIONS.filter(
            (b) =>
              b.label.toLowerCase().includes(q) ||
              b.description.toLowerCase().includes(q),
          )
        },

        command({ editor, range, props: item }) {
          editor.chain().focus().deleteRange(range).insertContent(item.insertContent).run()
        },

        render() {
          let popupEl: HTMLDivElement | null = null
          let root: Root | null = null
          const menuRef = createRef<SlashCommandMenuRef>()

          function updatePosition(clientRect: (() => DOMRect | null) | null | undefined) {
            if (!popupEl || !clientRect) return
            const rect = clientRect()
            if (!rect) return
            const spaceBelow = window.innerHeight - rect.bottom
            const menuH = popupEl.offsetHeight || 300
            const top = spaceBelow > menuH + 8
              ? rect.bottom + window.scrollY + 4
              : rect.top + window.scrollY - menuH - 4
            popupEl.style.left = `${Math.max(4, rect.left + window.scrollX)}px`
            popupEl.style.top = `${top}px`
          }

          return {
            onStart(props: SuggestionProps<BlockDefinition, BlockDefinition>) {
              popupEl = document.createElement('div')
              popupEl.style.position = 'absolute'
              popupEl.style.zIndex = '9999'
              document.body.appendChild(popupEl)

              root = createRoot(popupEl)
              root.render(
                createElement(SlashCommandMenu, {
                  ref: menuRef,
                  items: props.items,
                  command: props.command,
                }),
              )

              // Position after a microtask so the menu has rendered and has height
              setTimeout(() => updatePosition(props.clientRect), 0)
            },

            onUpdate(props: SuggestionProps<BlockDefinition, BlockDefinition>) {
              root?.render(
                createElement(SlashCommandMenu, {
                  ref: menuRef,
                  items: props.items,
                  command: props.command,
                }),
              )
              updatePosition(props.clientRect)
            },

            onKeyDown(props: SuggestionKeyDownProps) {
              if (props.event.key === 'Escape') {
                root?.unmount()
                popupEl?.remove()
                return true
              }
              return menuRef.current?.onKeyDown(props.event) ?? false
            },

            onExit() {
              root?.unmount()
              popupEl?.remove()
              root = null
              popupEl = null
            },
          }
        },
      }),
    ]
  },
})
