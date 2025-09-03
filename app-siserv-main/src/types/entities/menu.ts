import {
    FontAwesome5,
    MaterialCommunityIcons,
    Octicons,
} from '@expo/vector-icons'
import { Route } from 'expo-router'

export interface IMenu {
    id: string
    title: string
    iconName?: keyof typeof MaterialCommunityIcons.glyphMap | string
    iconNameOcticons?: keyof typeof Octicons.glyphMap | string
    iconNameAwesome5?: keyof typeof FontAwesome5.glyphMap | string
    notifications?: number | Promise<number>
    redirect: Route<string>
    enabled: boolean
    inDevelopment?: boolean
}

export interface ISection {
    id: number | string
    title: string
    data: any
    enabled: boolean
}
