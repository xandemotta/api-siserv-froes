import { MaterialCommunityIcons } from '@expo/vector-icons'
import { DrawerActions } from '@react-navigation/native'
import { useNavigation } from 'expo-router'
import { Dimensions, Pressable, TouchableOpacity } from 'react-native'

import { colors } from '@/styles/colors'

export function MenuButton() {
    const navigation = useNavigation()
    const screenWidth = Dimensions.get('window').width

    const toggleMenu = () => navigation.dispatch(DrawerActions.toggleDrawer())

    return (
        <TouchableOpacity onPress={toggleMenu}>
            <MaterialCommunityIcons
                name="menu"
                size={screenWidth / 15}
                color={colors.white}
            />
        </TouchableOpacity>
    )
}
