import { usePortOpsController } from '@/controllers/portops/use-portops-controller'
import clsx from 'clsx'
import { View } from 'react-native'
import { ImageListModal } from '../images/image-list-modal'
import { Button } from '../ui/button'

export default function PortOpButtons() {
    const images = []
    const sendImages = () => {}
    const { disabled, isImagesListModalVisible, setIsImagesListModalVisible } =
        usePortOpsController()
    return (
        <View className="w-full ">
            <View className="flex-col justify-between gap-0">
                <View className="flex-row items-end justify-between gap-4 px-12 py-2">
                    <Button
                        title="Imagens"
                        icon="camera"
                        className={clsx(
                            'bg-zinc-800 flex-col flex-1 h-24 px-4',
                            {}
                        )}
                        textClassName="text-sm"
                        onPress={() => setIsImagesListModalVisible(true)}
                    />

                    <Button
                        title="Ocorrências"
                        icon="satellite-uplink"
                        className={clsx(
                            'bg-zinc-800 flex-col flex-1 h-24 px-4',
                            {}
                        )}
                        textClassName="text-sm"
                    />
                </View>

                <View className="flex-row items-end justify-between gap-4 px-12 py-2">
                    <Button
                        title="Documentos"
                        icon="file-document"
                        className={clsx(
                            'bg-zinc-800 flex-col flex-1 h-24 px-4',
                            { 'opacity-40': true }
                        )}
                        textClassName="text-sm"
                        disabled
                    />

                    <Button
                        title="Informações"
                        icon="information"
                        className={clsx(
                            'bg-zinc-800 flex-col flex-1 h-24 px-4',
                            {}
                        )}
                        textClassName="text-sm"
                    />
                </View>
            </View>

            <ImageListModal
                images={images}
                isLoading={false}
                disabled={disabled}
                sendImages={sendImages}
                handleRefresh={() => {}}
                handleIsImagesModalVisible={setIsImagesListModalVisible}
                isImagesModalVisible={isImagesListModalVisible}
            />
        </View>
    )
}
