import { StyleSheet } from 'react-native'

import { IS_ANDROID, STATUS_BAR_HEIGHT } from '@/utils/constants/system'

export const styles = StyleSheet.create({
    toast: {
        paddingTop: IS_ANDROID ? Math.floor(STATUS_BAR_HEIGHT ?? 0) + 5 : 0,
        // zIndex: 1000,
    },
})
