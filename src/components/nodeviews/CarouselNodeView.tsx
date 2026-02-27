import { useRef, useEffect, useState } from 'react'
import { NodeViewWrapper, NodeViewContent } from '@tiptap/react'
import type { NodeViewProps } from '@tiptap/react'
import { Plus, X } from 'lucide-react'

/**
 * Card-based carousel editor.
 *
 * Top: a horizontal strip of numbered card "chips" — click to navigate,
 *      hover to reveal a remove (×) button, and a dashed (+) at the end
 *      to add a new card.
 *
 * Bottom: the active card's full editable content, shown one slide at a
 *         time via CSS transform (same technique as the previous design).
 */
export function CarouselNodeView({ node, editor, getPos }: NodeViewProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)

  // Clamp currentSlide if slides are removed
  const slideCount = node.childCount
  const clampedSlide = Math.min(currentSlide, Math.max(0, slideCount - 1))

  useEffect(() => {
    if (clampedSlide !== currentSlide) setCurrentSlide(clampedSlide)
  }, [clampedSlide, currentSlide])

  // ── Slide transform ──────────────────────────────────────────────────
  // Tiptap inserts a [data-node-view-content-react] wrapper between
  // NodeViewContent and the actual slide node-views AFTER the parent
  // mounts, so we poll via rAF until it appears, then apply translateX.
  const reactWrapperRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    let rafId: number
    const apply = () => {
      if (reactWrapperRef.current) {
        reactWrapperRef.current.style.transform = `translateX(-${clampedSlide * 100}%)`
        return
      }
      const container = scrollRef.current
      if (!container) { rafId = requestAnimationFrame(apply); return }
      const el = container.querySelector<HTMLElement>('[data-node-view-content-react]')
      if (!el) { rafId = requestAnimationFrame(apply); return }
      reactWrapperRef.current = el
      el.style.transform = `translateX(-${clampedSlide * 100}%)`
    }
    rafId = requestAnimationFrame(apply)
    return () => cancelAnimationFrame(rafId)
  }, [clampedSlide])

  // Auto-scroll the card strip so the active chip stays visible
  useEffect(() => {
    const strip = stripRef.current
    if (!strip) return
    const activeChip = strip.querySelector('.carousel-card-chip--active') as HTMLElement | null
    if (activeChip) {
      activeChip.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' })
    }
  }, [clampedSlide])

  // ── Selection sync ────────────────────────────────────────────────────
  // When the editor cursor moves into a different slide (e.g. navigated
  // from the format panel or via keyboard), update the visible slide.
  useEffect(() => {
    const sync = () => {
      if (typeof getPos !== 'function') return
      const pos = getPos()
      if (pos === undefined) return

      const currentNode = editor.state.doc.nodeAt(pos)
      if (!currentNode || currentNode.type.name !== 'carousel') return

      const { from: selFrom } = editor.state.selection
      if (selFrom <= pos || selFrom >= pos + currentNode.nodeSize) return

      const contentStart = pos + 1
      currentNode.forEach((_child, offset, index) => {
        const slideStart = contentStart + offset
        const slideEnd = slideStart + _child.nodeSize
        if (selFrom >= slideStart && selFrom < slideEnd) {
          setCurrentSlide(prev => prev === index ? prev : index)
        }
      })
    }

    editor.on('selectionUpdate', sync)
    return () => { editor.off('selectionUpdate', sync) }
  }, [editor, getPos])

  // ── BlockStyle inline overrides ──────────────────────────────────────
  const blockStyle = {
    backgroundColor: (node.attrs.backgroundColor as string | null) ?? undefined,
    boxShadow:   node.attrs.borderColor ? `0 0 0 1.5px ${node.attrs.borderColor as string}` : undefined,
    borderRadius: node.attrs.borderRadius != null ? `${node.attrs.borderRadius}px` : undefined,
  }

  // ── Navigate to a slide ─────────────────────────────────────────────
  // Switching the visual slide AND placing the editor cursor inside its
  // content ensures click-to-insert from the palette targets the right card.

  const goToSlide = (index: number) => {
    setCurrentSlide(index)

    if (typeof getPos !== 'function') return
    const pos = getPos()
    if (pos === undefined) return

    node.forEach((_child, offset, i) => {
      if (i === index) {
        try {
          // pos + 1        → inside carousel content
          //   + offset      → at carouselSlide node
          //   + 1           → inside carouselSlide content
          //   + 1           → inside first child (paragraph) content
          const textPos = pos + 1 + offset + 2
          editor.chain().focus().setTextSelection(textPos).run()
        } catch {
          /* position may be invalid if the slide just changed — safe to ignore */
        }
      }
    })
  }

  // ── Add / remove slides ──────────────────────────────────────────────

  const addSlide = () => {
    if (typeof getPos !== 'function') return
    const pos = getPos()
    if (pos === undefined) return
    const insertPos = pos + node.nodeSize - 1
    editor.chain().focus().insertContentAt(insertPos, {
      type: 'carouselSlide',
      content: [{ type: 'paragraph' }],
    }).run()
    setCurrentSlide(slideCount) // jump to the new card
  }

  const removeSlide = (index: number) => {
    if (typeof getPos !== 'function') return
    const pos = getPos()
    if (pos === undefined || slideCount <= 1) return

    let slideOffset = 0
    let slideSize   = 0
    node.forEach((child, offset, i) => {
      if (i === index) {
        slideOffset = offset
        slideSize   = child.nodeSize
      }
    })

    const from = pos + 1 + slideOffset
    editor.chain().focus().deleteRange({ from, to: from + slideSize }).run()

    if (index <= clampedSlide && clampedSlide > 0) {
      setCurrentSlide(clampedSlide - 1)
    }
  }

  // ── Render ───────────────────────────────────────────────────────────

  return (
    <NodeViewWrapper className="carousel-node" style={blockStyle}>

      {/* ── Card navigation strip (non-editable) ── */}
      <div className="carousel-strip" contentEditable={false} ref={stripRef}>
        <div className="carousel-strip-inner">
          {Array.from({ length: slideCount }).map((_, i) => (
            <div
              key={i}
              className={`carousel-card-chip${i === clampedSlide ? ' carousel-card-chip--active' : ''}`}
              onClick={() => goToSlide(i)}
            >
              <span className="carousel-card-chip-num">{i + 1}</span>
              {slideCount > 1 && (
                <button
                  className="carousel-card-chip-remove"
                  onClick={(e) => { e.stopPropagation(); removeSlide(i) }}
                  title="Remove card"
                >
                  <X size={10} />
                </button>
              )}
            </div>
          ))}

          <button className="carousel-add-card" onClick={addSlide} title="Add card">
            <Plus size={16} />
          </button>
        </div>
      </div>

      {/* ── Active card content ── */}
      <div ref={scrollRef} className="carousel-scroll">
        <NodeViewContent className="carousel-slides" />
      </div>

    </NodeViewWrapper>
  )
}
