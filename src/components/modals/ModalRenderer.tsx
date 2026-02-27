import { useModalContext } from '../../store/modalContext'
import { ImageUploadModal } from './ImageUploadModal'
import { GifModal } from './GifModal'
import { VideoModal } from './VideoModal'
import { FileUploadModal } from './FileUploadModal'
import { URLModal } from './URLModal'

export function ModalRenderer() {
  const { modalType } = useModalContext()

  switch (modalType) {
    case 'image': return <ImageUploadModal />
    case 'gif':   return <GifModal />
    case 'video': return <VideoModal />
    case 'file':  return <FileUploadModal />
    case 'url':   return <URLModal />
    default:      return null
  }
}
