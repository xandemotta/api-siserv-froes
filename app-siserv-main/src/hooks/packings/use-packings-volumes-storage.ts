import { useMMKVString } from 'react-native-mmkv'

import { storage } from '@/lib/mmkv/storage'
import { PACKING_VOLUMES } from '@/utils/constants/storage-keys'

export const usePackingVolumesStorage = () => {
    const [packingVolumesMMKV, setPackingVolumesMMKV] = useMMKVString(
        PACKING_VOLUMES,
        storage
    )

    if (packingVolumesMMKV === undefined) {
        return ['[]', setPackingVolumesMMKV] as const
    }

    return [packingVolumesMMKV, setPackingVolumesMMKV] as const
}
