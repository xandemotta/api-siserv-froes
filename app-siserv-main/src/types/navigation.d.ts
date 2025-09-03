import {
    IconNameAwesome5Type,
    IconNameOcticonsType,
    IconNameType,
} from '@/components/ui/drawer-button'
import { DrawerNavigationOptions } from '@react-navigation/drawer'
import React from 'react'

interface CustomOptions extends DrawerNavigationOptions {
    iconName?: IconNameType
    iconNameOcticons?: IconNameOcticonsType
    iconNameAwesome5?: IconNameAwesome5Type
    isDivider?: boolean
    notifications?: number
    sectionTitle?: string
}
