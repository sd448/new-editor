import { PALETTE_GRID, BLOCK_MAP, BLOCKS_BY_CATEGORY } from './blockDefinitions'
import { DraggableBlockItem } from './DraggableBlockItem'

export function BlockPalette() {
  return (
    <div className="flex flex-col gap-6 px-4 py-2">

      {/* ── Blocks grid ── */}
      <div>
        <h3 className="text-sm font-semibold text-slate-700">Blocks</h3>
        <p className="text-xs text-slate-400 mt-0.5 mb-3">
          Drag and drop any item to the article
        </p>
        <div className="grid grid-cols-4 gap-2">
          {PALETTE_GRID.map(item => {
            const block = BLOCK_MAP[item.definitionId]
            if (!block) return null
            return (
              <DraggableBlockItem
                key={item.definitionId}
                block={block}
                variant="grid"
                displayLabel={item.label}
                displayIconName={item.iconName}
              />
            )
          })}
        </div>
      </div>

      {/* ── Block Layouts list ── */}
      <div>
        <h3 className="text-sm font-semibold text-slate-700">Block Layouts</h3>
        <p className="text-xs text-slate-400 mt-0.5 mb-3">
          Add a layout and then place other blocks inside
        </p>
        <div className="flex flex-col gap-2">
          {BLOCKS_BY_CATEGORY.layout.map(block => (
            <DraggableBlockItem key={block.id} block={block} variant="list" accent />
          ))}
        </div>
      </div>

    </div>
  )
}
