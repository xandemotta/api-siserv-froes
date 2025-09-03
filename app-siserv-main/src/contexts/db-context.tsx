import LoadingOverlay from '@/components/ui/loading-overlay'
import useTabsyncController from '@/controllers/sync/use-tabsync-controller'
import { AppDataSource } from '@/db/source'
import { TABCOMPROVANTE } from '@/db/tables/tabcomprovante'
import { TABFOLLOW_APP } from '@/db/tables/tabfollow_app'
import { TABSYNC } from '@/db/tables/tabsync'
import { TABUSER } from '@/db/tables/tabuser'
import { TABVIAGEM } from '@/db/tables/tabviagem'
import { TABVIAGEM_COMPR } from '@/db/tables/tabviagem_compr'
import { TABVIAGEM_ETAPA } from '@/db/tables/tabviagem_etapa'
import { TABVIAGEM_ETAPA_RESP } from '@/db/tables/tabviagem_etapa_resp'
import { TABVIAGEM_OCORRENCIA } from '@/db/tables/tabviagem_ocorrencia'
import NetInfo, { NetInfoState } from '@react-native-community/netinfo'
import { usePathname } from 'expo-router'
import React, { createContext, useContext, useEffect, useState } from 'react'
import { Platform } from 'react-native'
import DeviceInfo from 'react-native-device-info'
import SQLite from 'react-native-sqlite-storage'
import { Not } from 'typeorm'
import { DataSource } from 'typeorm/browser'

interface DBContextType {
    AppDataSource: DataSource
    isOnline: boolean
}

export const DBContext = createContext<DBContextType | undefined>(undefined)

export function DBProvider({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const tabsyncInterval = 1 * 60 // 1 minuto
    const [isOnline, setIsOnline] = useState<boolean>(true)
    const [isDBReady, setIsDBReady] = useState<boolean>(false)

    const { register } = useTabsyncController()

    useEffect(() => {
        initDB()

        getNetInfo()
    }, [])

    useEffect(() => {
        register(tabsyncInterval)
    }, [pathname])

    const initDB = async () => {
        // console.log(await AppDataSource.migrations)
        SQLite.enablePromise(true)

        await AppDataSource.initialize()
            .then(() => {
                console.log('DBProvider: Connection success!')
            })
            .catch((error) =>
                console.log('DBProvider: Connection fail.', error)
            )
        await AppDataSource.runMigrations()
            .then(() => {
                console.log('DBProvider: Migrations success!')
            })
            .catch(() => {
                console.log('DBProvider: Migrations fail.')
            })

        await initUser()

        // console.log(await AppDataSource.migrations)

        const syncRepository = AppDataSource.getRepository(TABSYNC)

        // Nao funciona, setSync undefined, buscar outra solução
        // dbTables.forEach((table: any) => {
        //     table.setSyncRepository(syncRepository)
        // })

        TABVIAGEM.setSyncRepository(syncRepository)
        TABVIAGEM_ETAPA.setSyncRepository(syncRepository)
        TABVIAGEM_ETAPA_RESP.setSyncRepository(syncRepository)
        TABVIAGEM_OCORRENCIA.setSyncRepository(syncRepository)
        TABVIAGEM_COMPR.setSyncRepository(syncRepository)
        TABCOMPROVANTE.setSyncRepository(syncRepository)
        TABFOLLOW_APP.setSyncRepository(syncRepository)

        setIsDBReady(true)
    }

    const getDeviceId = async () => {
        let deviceId = ''

        if (Platform.OS === 'android') {
            deviceId = await DeviceInfo.getAndroidId()
        } else {
            deviceId = await DeviceInfo.getUniqueId()
        }

        console.log({ deviceId })

        return deviceId
    }

    const initUser = async () => {
        try {
            const tabUserRepository = AppDataSource.getRepository(TABUSER)
            const existingUser = await tabUserRepository.findOne({
                where: {
                    id_user: Not(null) as unknown as string,
                },
                order: {
                    id: 'ASC',
                },
            })

            if (!existingUser) {
                const newUser = tabUserRepository.create({
                    id_user: await getDeviceId(),
                    name: 'Usuário',
                    cpf: null,
                    user_type: 'USER',
                    third_party: true,
                })

                await tabUserRepository.save(newUser)
                console.log('DBProvider: New user created:', newUser)
            } else {
                console.log('DBProvider: User already exists:', existingUser)
            }
        } catch (error) {
            console.log(error)
        }
    }

    const getNetInfo = async () => {
        try {
            const result = await NetInfo.fetch().then((state: NetInfoState) => {
                const connected = state.isConnected
                return connected
            })

            setIsOnline(result)
        } catch (error) {
            console.log(error)
            setIsOnline(true)
        }
    }

    if (!isDBReady) {
        return <LoadingOverlay shouldRender={isDBReady} />
    }

    return (
        <DBContext.Provider value={{ AppDataSource, isOnline }}>
            {children}
        </DBContext.Provider>
    )
}

export const useDB = () => {
    const context = useContext(DBContext)
    if (!context) {
        throw new Error('useDB must be used within a DBProvider')
    }
    return context
}
