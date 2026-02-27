import { createContext, useContext, useState, type ReactNode } from 'react'

export type ModalType = 'image' | 'gif' | 'video' | 'file' | 'url'

export interface InsertTarget {
  /** Position to insert at (when replaceRange is null) */
  pos: number
  /** Replace this range instead of inserting (e.g. empty-paragraph swap) */
  replaceRange: { from: number; to: number } | null
}

interface ModalContextValue {
  modalType: ModalType | null
  insertTarget: InsertTarget | null
  openModal: (type: ModalType, target: InsertTarget) => void
  closeModal: () => void
}

const ModalContext = createContext<ModalContextValue | null>(null)

export function ModalProvider({ children }: { children: ReactNode }) {
  const [modalType, setModalType] = useState<ModalType | null>(null)
  const [insertTarget, setInsertTarget] = useState<InsertTarget | null>(null)

  function openModal(type: ModalType, target: InsertTarget) {
    setModalType(type)
    setInsertTarget(target)
  }

  function closeModal() {
    setModalType(null)
    setInsertTarget(null)
  }

  return (
    <ModalContext.Provider value={{ modalType, insertTarget, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  )
}

export function useModalContext(): ModalContextValue {
  const ctx = useContext(ModalContext)
  if (!ctx) throw new Error('useModalContext must be used inside ModalProvider')
  return ctx
}
