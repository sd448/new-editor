import { NodeViewWrapper, NodeViewContent } from '@tiptap/react'
import type { NodeViewProps } from '@tiptap/react'
import { useState, useCallback, useRef } from 'react'

export function FlipCardNodeView({ node, updateAttributes }: NodeViewProps) {
  const activeFace = (node.attrs.activeFace as string) ?? 'front'
  const minHeight  = (node.attrs.minHeight  as number) ?? 200

  const [flipPhase, setFlipPhase] = useState<'idle' | 'out' | 'in'>('idle')
  const flipTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const blockStyle = {
    backgroundColor: (node.attrs.backgroundColor as string | null) ?? undefined,
    boxShadow:   node.attrs.borderColor ? `0 0 0 1.5px ${node.attrs.borderColor as string}` : undefined,
    borderRadius: node.attrs.borderRadius != null ? `${node.attrs.borderRadius}px` : undefined,
  }

  const switchFace = useCallback((face: string) => {
    if (face === activeFace || flipPhase !== 'idle') return

    if (flipTimer.current) clearTimeout(flipTimer.current)

    // Phase 1: rotate out (current face disappears toward edge-on)
    setFlipPhase('out')
    flipTimer.current = setTimeout(() => {
      // Midpoint: swap the visible face
      updateAttributes({ activeFace: face })
      // Phase 2: rotate in (new face appears from edge-on)
      setFlipPhase('in')
      flipTimer.current = setTimeout(() => {
        setFlipPhase('idle')
      }, 300)
    }, 300)
  }, [activeFace, flipPhase, updateAttributes])

  return (
    <NodeViewWrapper
      className="flip-card-node"
      data-active-face={activeFace}
      data-flip={flipPhase !== 'idle' ? flipPhase : undefined}
      style={{ minHeight, ...blockStyle }}
    >
      {/* ── Content: both FlipCardSide nodes rendered here ── */}
      <NodeViewContent className="flip-card-inner" />

      {/* ── Face indicator dots (non-editable) ── */}
      <div className="flip-card-indicators" contentEditable={false}>
        <button
          className={`flip-card-dot${activeFace === 'front' ? ' flip-card-dot--active' : ''}`}
          onClick={() => switchFace('front')}
        >
          <span className="flip-card-dot-circle" />
          <span>Front Side</span>
        </button>
        <button
          className={`flip-card-dot${activeFace === 'back' ? ' flip-card-dot--active' : ''}`}
          onClick={() => switchFace('back')}
        >
          <span className="flip-card-dot-circle" />
          <span>Back Side</span>
        </button>
      </div>
    </NodeViewWrapper>
  )
}
