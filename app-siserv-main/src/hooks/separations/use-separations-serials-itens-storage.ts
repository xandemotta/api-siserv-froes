import { useMMKVString } from 'react-native-mmkv'

import { storage } from '@/lib/mmkv/storage'
import { SEPARATIONS_SERIALS } from '@/utils/constants/storage-keys'

export const useSeparationsSerialsStorage = () => {
    const [separationsSerialsMMKV, setSeparationsSerialsMMKV] = useMMKVString(
        SEPARATIONS_SERIALS,
        storage
    )

    if (separationsSerialsMMKV === undefined) {
        return ['[]', setSeparationsSerialsMMKV] as const
    }

    return [separationsSerialsMMKV, setSeparationsSerialsMMKV] as const
}
