import { useMMKVString } from 'react-native-mmkv'

import { storage } from '@/lib/mmkv/storage'
import { RECEIPT_DOC_NUMBER_OPTION } from '@/utils/constants/storage-keys'

export const useReceiptDocNumberOptions = () => {
    const [docNumberOptionMMKV, setDocNumberOptionMMKV] = useMMKVString(
        RECEIPT_DOC_NUMBER_OPTION,
        storage
    )

    if (docNumberOptionMMKV === undefined) {
        return ['[]', setDocNumberOptionMMKV] as const
    }

    return [docNumberOptionMMKV, setDocNumberOptionMMKV] as const
}
