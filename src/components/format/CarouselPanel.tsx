import { useState, useEffect, useCallback } from 'react'
import { Fragment } from '@tiptap/pm/model'
import { ChevronUp, ChevronDown, X, Plus } from 'lucide-react'
import clsx from 'clsx'
import { useEditorContext } from '../../store/editorContext'

interface SlideInfo {
  index: number
  summary: string
  contentType: 'image' | 'heading' | 'text' | 'list' | 'code' | 'mixed' | 'empty'
}

export function CarouselPanel() {
  const { editor } = useEditorContext()
  const [slides, setSlides] = useState<SlideInfo[]>([])
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const [carouselPos, setCarouselPos] = useState<number | null>(null)

  // ── Sync slide list + active slide from editor state ────────────────

  useEffect(() => {
    if (!editor) return
    const sync = () => {
      const { $from } = editor.state.selection

      // Find carousel ancestor
      let carouselDepth = -1
      for (let d = $from.depth; d >= 0; d--) {
        if ($from.node(d).type.name === 'carousel') {
          carouselDepth = d
          break
        }
      }

      if (carouselDepth === -1) {
        setSlides([])
        setCarouselPos(null)
        return
      }

      const carouselNode = $from.node(carouselDepth)
      const cPos = $from.before(carouselDepth)
      setCarouselPos(cPos)

      // Extract slide info
      const slideInfos: SlideInfo[] = []
      carouselNode.forEach((slideNode, _offset, index) => {
        let summary = ''
        let contentType: SlideInfo['contentType'] = 'empty'

        slideNode.forEach((child) => {
          // Already found something — mark as mixed if there's more
          if (contentType !== 'empty' && contentType !== 'text') {
            if (child.type.name !== 'paragraph' || child.textContent.trim()) {
              contentType = 'mixed'
            }
            return
          }

          if (child.type.name === 'image') {
            contentType = 'image'
            summary = (child.attrs.alt as string) || 'Image'
          } else if (child.type.name === 'heading') {
            contentType = 'heading'
            const text = child.textContent || 'Heading'
            summary = text.length > 24 ? text.substring(0, 24) + '\u2026' : text
          } else if (['bulletList', 'orderedList', 'taskList'].includes(child.type.name)) {
            contentType = 'list'
            summary = 'List'
          } else if (child.type.name === 'codeBlock') {
            contentType = 'code'
            summary = 'Code block'
          } else if (child.type.name === 'paragraph' && child.textContent.trim()) {
            contentType = 'text'
            const text = child.textContent.trim()
            summary = text.length > 24 ? text.substring(0, 24) + '\u2026' : text
          }
        })

        if (!summary) {
          summary = contentType === 'empty' ? 'Empty card' : 'Mixed content'
        }

        slideInfos.push({ index, summary, contentType })
      })

      setSlides(slideInfos)

      // Determine which slide the cursor is in
      const contentStart = $from.start(carouselDepth)
      carouselNode.forEach((_child, offset, idx) => {
        const slideStart = contentStart + offset
        const slideEnd = slideStart + _child.nodeSize
        if ($from.pos >= slideStart && $from.pos < slideEnd) {
          setActiveSlideIndex(idx)
        }
      })
    }

    editor.on('selectionUpdate', sync)
    editor.on('update', sync)
    sync()
    return () => { editor.off('selectionUpdate', sync); editor.off('update', sync) }
  }, [editor])

  // ── Navigate to a specific slide ─────────────────────────────────────

  const goToSlide = useCallback((index: number) => {
    if (!editor || carouselPos === null) return
    const carouselNode = editor.state.doc.nodeAt(carouselPos)
    if (!carouselNode) return

    carouselNode.forEach((_child, offset, i) => {
      if (i === index) {
        try {
          const textPos = carouselPos + 1 + offset + 2
          editor.chain().focus().setTextSelection(textPos).run()
        } catch { /* ignore */ }
      }
    })
  }, [editor, carouselPos])

  // ── Add a new slide ──────────────────────────────────────────────────

  const addSlide = useCallback(() => {
    if (!editor || carouselPos === null) return
    const carouselNode = editor.state.doc.nodeAt(carouselPos)
    if (!carouselNode) return

    const insertPos = carouselPos + carouselNode.nodeSize - 1
    editor.chain().focus().insertContentAt(insertPos, {
      type: 'carouselSlide',
      content: [{ type: 'paragraph' }],
    }).run()

    // Navigate to the new slide after insertion
    setTimeout(() => goToSlide(carouselNode.childCount), 50)
  }, [editor, carouselPos, goToSlide])

  // ── Delete a slide ───────────────────────────────────────────────────

  const deleteSlide = useCallback((index: number) => {
    if (!editor || carouselPos === null) return
    const carouselNode = editor.state.doc.nodeAt(carouselPos)
    if (!carouselNode || carouselNode.childCount <= 1) return

    let slideOffset = 0
    let slideSize = 0
    carouselNode.forEach((child, offset, i) => {
      if (i === index) {
        slideOffset = offset
        slideSize = child.nodeSize
      }
    })

    const from = carouselPos + 1 + slideOffset
    editor.chain().focus().deleteRange({ from, to: from + slideSize }).run()
  }, [editor, carouselPos])

  // ── Reorder a slide (swap with adjacent) ─────────────────────────────

  const moveSlide = useCallback((index: number, direction: 'up' | 'down') => {
    if (!editor || carouselPos === null) return
    const carouselNode = editor.state.doc.nodeAt(carouselPos)
    if (!carouselNode) return

    const targetIndex = direction === 'up' ? index - 1 : index + 1
    if (targetIndex < 0 || targetIndex >= carouselNode.childCount) return

    // Ensure iA < iB so positions are straightforward
    const [iA, iB] = index < targetIndex ? [index, targetIndex] : [targetIndex, index]

    let slideAOffset = 0
    let slideBOffset = 0
    let slideBSize = 0

    carouselNode.forEach((child, offset, i) => {
      if (i === iA) slideAOffset = offset
      if (i === iB) { slideBOffset = offset; slideBSize = child.nodeSize }
    })

    const slideANode = carouselNode.child(iA)
    const slideBNode = carouselNode.child(iB)

    const carouselContentStart = carouselPos + 1
    const from = carouselContentStart + slideAOffset
    const to = carouselContentStart + slideBOffset + slideBSize

    // Swap: replace [A, B] range with [B, A]
    const { tr } = editor.state
    tr.replaceWith(from, to, Fragment.from([slideBNode, slideANode]))
    editor.view.dispatch(tr)

    // Navigate to the moved slide's new position
    setTimeout(() => goToSlide(targetIndex), 50)
  }, [editor, carouselPos, goToSlide])

  // ── Render ───────────────────────────────────────────────────────────

  if (!editor) return null

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Carousel</p>

      {/* Slide list */}
      <div className="flex flex-col gap-1.5">
        {slides.map((slide) => (
          <div
            key={slide.index}
            onClick={() => goToSlide(slide.index)}
            className={clsx(
              'flex items-center gap-2 rounded-lg px-2 py-1.5 cursor-pointer transition-colors border',
              slide.index === activeSlideIndex
                ? 'bg-indigo-50 border-indigo-200'
                : 'bg-white border-slate-100 hover:bg-slate-50',
            )}
          >
            {/* Slide number */}
            <div
              className={clsx(
                'w-8 h-8 rounded-md flex items-center justify-center text-xs font-bold shrink-0 border',
                slide.index === activeSlideIndex
                  ? 'bg-indigo-100 border-indigo-200 text-indigo-600'
                  : 'bg-slate-50 border-slate-200 text-slate-400',
              )}
            >
              {slide.index + 1}
            </div>

            {/* Content summary */}
            <div className="flex-1 min-w-0">
              <span className="text-xs text-slate-600 block truncate">{slide.summary}</span>
            </div>

            {/* Move + delete actions */}
            <div className="flex items-center gap-0.5 shrink-0">
              <button
                className="w-5 h-5 rounded flex items-center justify-center text-slate-300 hover:text-slate-600 hover:bg-slate-200 disabled:opacity-30 disabled:cursor-default"
                onClick={(e) => { e.stopPropagation(); moveSlide(slide.index, 'up') }}
                disabled={slide.index === 0}
                title="Move up"
              >
                <ChevronUp size={12} />
              </button>
              <button
                className="w-5 h-5 rounded flex items-center justify-center text-slate-300 hover:text-slate-600 hover:bg-slate-200 disabled:opacity-30 disabled:cursor-default"
                onClick={(e) => { e.stopPropagation(); moveSlide(slide.index, 'down') }}
                disabled={slide.index === slides.length - 1}
                title="Move down"
              >
                <ChevronDown size={12} />
              </button>
              {slides.length > 1 && (
                <button
                  className="w-5 h-5 rounded flex items-center justify-center text-slate-300 hover:text-red-500 hover:bg-red-50"
                  onClick={(e) => { e.stopPropagation(); deleteSlide(slide.index) }}
                  title="Delete card"
                >
                  <X size={12} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add card button */}
      <button
        onClick={addSlide}
        className="flex items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-200 px-3 py-2 text-xs font-medium text-slate-400 hover:border-indigo-300 hover:text-indigo-500 hover:bg-indigo-50/50 transition-colors"
      >
        <Plus size={14} />
        Add card
      </button>
    </div>
  )
}
