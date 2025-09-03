import { FlatList, Text } from 'react-native'

import { Notifications } from '@/components/notifications'
import { MenuHeader } from '@/components/ui/menu-header'
import { SafeScreen } from '@/components/ui/safe-screen'
import { useVersions } from '@/hooks/version/use-versions'
import { showErrorMessage } from '@/lib/toast/toasts'
import { useEffect, useMemo } from 'react'
import DeviceInfo from 'react-native-device-info'

export default function News() {
    const appVersion = DeviceInfo.getVersion()

    console.log({ appVersion })
    const { versions, refetchVersions, isFetchingVersions, isErrorVersions } =
        useVersions()

    useEffect(() => {
        if (isErrorVersions) {
            showErrorMessage(
                'Não foi possível carregar as versões, por favor tente mais tarde!'
            )
        }
    }, [isErrorVersions])

    const formattedVersions = useMemo(() => {
        return versions.map((release) => ({
            ...release,
            body: release.body
                .replace(/(?:APK|AAB):\s*https:\/\/[\S]+/gi, '')
                .trim(),
        }))
    }, [versions])
    return (
        <SafeScreen>
            <MenuHeader />

            <FlatList
                data={formattedVersions}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => <Notifications data={item} />}
                contentContainerClassName="gap-6"
                ListHeaderComponent={() => (
                    <Text className="my-2 text-sm uppercase text-zinc-400 font-subtitle">
                        Novidades
                    </Text>
                )}
                onRefresh={refetchVersions}
                refreshing={isFetchingVersions}
            />
        </SafeScreen>
    )
}
