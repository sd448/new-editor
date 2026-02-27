import { Extension } from '@tiptap/core'

/**
 * Block types that support visual styling attributes.
 * Excludes table (complex cell structure), horizontalRule (no content), image (no text).
 */
const STYLED_TYPES = [
  'paragraph',
  'heading',
  'blockquote',
  'codeBlock',
  'bulletList',
  'orderedList',
  'taskList',
  // Layout container blocks — bg / border / radius on the shell
  'twoColumnLayout',
  'accordion',
  'flipCard',
  'carousel',
]

/**
 * BlockStyle — adds block-level style attributes to all major block nodes.
 *
 * Attributes stored on the ProseMirror node (via data-* + inline style):
 *   • backgroundColor  — CSS color string or null
 *   • borderColor      — CSS color string or null (rendered as box-shadow to avoid layout shifts)
 *   • borderRadius     — pixel value (number) or null
 *   • textColor        — CSS color string or null
 *   • fontFamily       — 'serif' | 'mono' | 'bold' | null  (null = default sans-serif)
 *   • textDecoration   — 'bold' | 'italic' | 'underline' | 'strikethrough' | null
 */
export const BlockStyle = Extension.create({
  name: 'blockStyle',

  addGlobalAttributes() {
    return [
      {
        types: STYLED_TYPES,
        attributes: {

          // ── Background colour ───────────────────────────────────────────
          backgroundColor: {
            default: null,
            parseHTML: el => el.getAttribute('data-bg') || null,
            renderHTML: attrs =>
              attrs.backgroundColor
                ? {
                    'data-bg': attrs.backgroundColor,
                    style: `background-color: ${attrs.backgroundColor}`,
                  }
                : {},
          },

          // ── Border (box-shadow so it doesn't shift layout) ──────────────
          borderColor: {
            default: null,
            parseHTML: el => el.getAttribute('data-border') || null,
            renderHTML: attrs =>
              attrs.borderColor
                ? {
                    'data-border': attrs.borderColor,
                    style: `box-shadow: 0 0 0 1.5px ${attrs.borderColor}`,
                  }
                : {},
          },

          // ── Corner radius ───────────────────────────────────────────────
          borderRadius: {
            default: null,
            parseHTML: el => {
              const v = el.getAttribute('data-radius')
              return v !== null ? Number(v) : null
            },
            renderHTML: attrs =>
              attrs.borderRadius != null
                ? {
                    'data-radius': String(attrs.borderRadius),
                    style: `border-radius: ${attrs.borderRadius}px`,
                  }
                : {},
          },

          // ── Text colour ─────────────────────────────────────────────────
          textColor: {
            default: null,
            parseHTML: el => el.getAttribute('data-text-color') || null,
            renderHTML: attrs =>
              attrs.textColor
                ? {
                    'data-text-color': attrs.textColor,
                    style: `color: ${attrs.textColor}`,
                  }
                : {},
          },

          // ── Font family ─────────────────────────────────────────────────
          fontFamily: {
            default: null,
            parseHTML: el => el.getAttribute('data-font') || null,
            renderHTML: attrs => {
              if (!attrs.fontFamily) return {}
              const styleMap: Record<string, string> = {
                serif: "font-family: Georgia, 'Times New Roman', serif",
                mono:  "font-family: ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, monospace",
                bold:  'font-weight: 700; letter-spacing: -0.02em',
              }
              const style = styleMap[attrs.fontFamily]
              return style ? { 'data-font': attrs.fontFamily, style } : {}
            },
          },

          // ── Text decoration (block-level override) ──────────────────────
          textDecoration: {
            default: null,
            parseHTML: el => el.getAttribute('data-tdec') || null,
            renderHTML: attrs => {
              if (!attrs.textDecoration) return {}
              const styleMap: Record<string, string> = {
                bold:          'font-weight: 700',
                italic:        'font-style: italic',
                underline:     'text-decoration: underline',
                strikethrough: 'text-decoration: line-through',
              }
              const style = styleMap[attrs.textDecoration]
              return style ? { 'data-tdec': attrs.textDecoration, style } : {}
            },
          },

        },
      },
    ]
  },
})
