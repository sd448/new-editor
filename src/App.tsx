import { EditorProvider } from './store/editorContext'
import { ModalProvider } from './store/modalContext'
import { ThreeColumnLayout } from './components/layout/ThreeColumnLayout'
import { ModalRenderer } from './components/modals/ModalRenderer'

export default function App() {
  return (
    <EditorProvider>
      <ModalProvider>
        <ThreeColumnLayout />
        <ModalRenderer />
      </ModalProvider>
    </EditorProvider>
  )
}
