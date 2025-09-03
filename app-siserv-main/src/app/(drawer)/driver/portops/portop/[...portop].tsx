import PortOpScreen from '@/components/portops/portop-screen'
import { ImageCameraProvider } from '@/contexts/image-camera-context'

export default function PortOp() {
    return (
        <ImageCameraProvider>
            <PortOpScreen />
        </ImageCameraProvider>
    )
}
