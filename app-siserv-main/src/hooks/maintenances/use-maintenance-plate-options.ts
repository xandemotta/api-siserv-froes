import { useMMKVString } from 'react-native-mmkv'

import { storage } from '@/lib/mmkv/storage'
import { MAINTENANCES_PLATE_OPTIONS } from '@/utils/constants/storage-keys'

export const useMaintenancePlateOptions = () => {
    const [plateOptionsMMKV, setPlateOptionsMMKV] = useMMKVString(
        MAINTENANCES_PLATE_OPTIONS,
        storage
    )

    if (plateOptionsMMKV === undefined) {
        return ['[]', setPlateOptionsMMKV] as const
    }

    return [plateOptionsMMKV, setPlateOptionsMMKV] as const
}
