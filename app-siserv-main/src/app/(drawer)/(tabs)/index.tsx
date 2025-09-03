import { Dimensions, Text, View } from 'react-native'

import { Menu } from '@/components/ui/menu'
import { MenuHeader } from '@/components/ui/menu-header'
import { SafeScreen } from '@/components/ui/safe-screen'
import { IMenu, ISection } from '@/types/entities/menu'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { SectionGrid } from 'react-native-super-grid'
import { isSubsequence } from '@/utils/helpers/is-subsequence'
import usePermissionsController from '@/controllers/permissions/use-permissions-controller'
import { TABVIAGEM_COMPR } from '@/db/tables/tabviagem_compr'
import { AppDataSource } from '@/db/source'

export default function Home() {
    const [menuToSearch, setMenuToSearch] = useState('')
    const screenWidth = Dimensions.get('window').width
    const itemDimension = screenWidth / 4 - 10

    const { sections, refetchAll, isFetchingAll } = usePermissionsController()

    const filteredSections = useMemo(() => {
        return sections.filter((section) => section.enabled)
    }, [sections])

    // Aqui server só pra debugar e apagar os comprovantes do banco local
    // useEffect(() => {
    //     AppDataSource.getRepository(TABVIAGEM_COMPR).clear()
    // }, [])

    const renderItem = useCallback(
        ({ item }: { item: IMenu }) => {
            const title = item.title.toLowerCase()
            const search = menuToSearch.toLowerCase()

            if (item.enabled === true) {
                if (search != '' && isSubsequence(title, search)) {
                    return <Menu item={item} />
                }

                if (search == '') {
                    return <Menu item={item} />
                }

                return null
            }
            return null
        },
        [menuToSearch]
    )

    const renderSectionHeader = useCallback(
        ({ section }: { section: ISection }) => {
            if (section.enabled === true) {
                return (
                    <View>
                        <Text className="my-2 uppercase text-md text-zinc-400 font-subtitle">
                            {section.title}
                        </Text>
                    </View>
                )
            }
            return null
        },
        []
    )

    return (
        <SafeScreen>
            <MenuHeader
                menuToSearch={menuToSearch}
                setMenuToSearch={setMenuToSearch}
            />

            <SectionGrid
                sections={filteredSections}
                itemDimension={itemDimension}
                // spacing={90}
                renderItem={renderItem}
                renderSectionHeader={renderSectionHeader}
                contentContainerClassName="gap-2"
                onRefresh={refetchAll}
                refreshing={isFetchingAll}
                // refreshing={false}
            />
        </SafeScreen>
    )
}
