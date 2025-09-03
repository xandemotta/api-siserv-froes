import * as BackgroundFetch from 'expo-background-fetch'
import { AppDataSource } from '@/db/source'
import { TABSYNC } from '@/db/tables/tabsync'
import axios from 'axios'
import { httpClient } from '@/lib/axios/http-client'
import NetInfo, { NetInfoState } from '@react-native-community/netinfo'

export default function TabSync(dependencies) {
    const name = 'TASK_TABSYNC'

    async function syncHandler(tableName, operation, data) {
        try {
            const repo = AppDataSource.getRepository(tableName)

            switch (operation) {
                case 'INSERT':
                    await repo.save(data)
                    console.log(
                        `syncHandler: Dados inseridos na tabela ${tableName}.`
                    )
                    break

                case 'UPDATE':
                    if (!data.id) {
                        console.log(
                            `syncHandler: ID é necessário para UPDATE na tabela ${tableName}.`
                        )
                        return
                    }
                    await repo.update(data.id, { id_sync: data.id_sync })
                    console.log(
                        `syncHandler: Dados atualizados na tabela ${tableName}. ID: ${data.id_sync}`
                    )
                    break

                case 'DELETE':
                    if (!data.id) {
                        console.log(
                            `syncHandler: ID é necessário para DELETE na tabela ${tableName}.`
                        )
                        return
                    }
                    await repo.delete(data.id)
                    console.log(
                        `syncHandler: Dados deletados da tabela ${tableName}. ID: ${data.id}`
                    )
                    break

                // case 'SELECT':
                //     const result = await repo.find(data)
                //     console.log(
                //         `syncHandler: Dados selecionados na tabela ${tableName}:`,
                //         JSON.stringify(result)
                //     )
                //     break

                default:
                    console.log(
                        `syncHandler: Operação ${operation} não suportada.`
                    )
                    return
            }
        } catch (err) {
            console.log(
                `Erro ao executar operação ${operation} na tabela ${tableName}:`,
                err.message
            )
        }
    }

    async function handleInternetConnection() {
        try {
            const result = await NetInfo.fetch().then((state: NetInfoState) => {
                const connected = state.isConnected
                return connected
            })

            return result
        } catch (error) {
            console.log(error)
        }
    }

    async function execute() {
        console.log(`${name}: Executando ...`)
        try {
            // Verificando conexão
            const isOnline = await handleInternetConnection()
            if (!isOnline) {
                console.log(`${name}: Sem conexão com a internet.`)
                return BackgroundFetch.BackgroundFetchResult.Failed
            }
            console.log(`${name}: Conexão ok, procurando dados...`)

            const syncRepo = AppDataSource.getRepository(TABSYNC)
            const syncDataList = await syncRepo.find({
                where: [{ status: 'PENDING' }, { status: 'ERROR' }],
                order: { id: 'ASC' },
            })

            // Verificando se existem dados pendentes
            if (!syncDataList || syncDataList.length === 0) {
                console.log(`${name}: Nenhum dado pendente encontrado.`)
                const delay = (time: number): Promise<void> => {
                    return new Promise((resolve) => {
                        setTimeout(resolve, time)
                    })
                }
                await delay(100)
                return BackgroundFetch.BackgroundFetchResult.NoData
            }
            console.log(
                `${name}: ${syncDataList.length} registros pendentes encontrados.`
            )

            // Processa cada dado pendente na TABSYNC
            for (const syncData of syncDataList) {
                const syncDataJSON = syncData?.data
                    ? JSON.parse(syncData?.data)
                    : null

                console.log(
                    `${name}: Dados encontrados, enviando id: ${syncData.id}`
                )
                try {
                    const syncSent: any = await axios.post(
                        `${httpClient.defaults.baseURL}/sync`,
                        syncData
                    )
                    if (syncSent.status !== 200) {
                        console.log(
                            `${name}: Falha ao enviar id: ${syncData.id}.`,
                            syncSent?.response?.data
                        )
                        console.log(
                            `${name}: Processamento interrompido devido a falha.`
                        )

                        return BackgroundFetch.BackgroundFetchResult.Failed // Stop processing
                    }
                    console.log(
                        `${name}: Enviado! ${syncSent?.data?.toString()}`
                    )

                    // Atualizando status na tabsync
                    await syncRepo.update(syncData.id, {
                        status: 'SENT',
                        message: JSON.stringify(syncSent?.data ?? {}),
                    })
                    const syncUpdated = await syncRepo.findOne({
                        where: { id: syncData.id, status: 'SENT' },
                    })
                    if (syncUpdated) {
                        console.log(
                            `${name}: Executada! id: ${syncUpdated.id}, status: ${syncUpdated.status}`
                        )
                    }

                    // Handling SELECT operation
                    // if (
                    //     syncData.operation === 'SELECT' &&
                    //     syncDataJSON.updated_at < syncSent.data.updated_at
                    // ) {
                    //     await syncHandler(
                    //         syncData.table_name,
                    //         'UPDATE',
                    //         syncSent.data
                    //     )
                    //     console.log(
                    //         `${name}: Consulta ok! id: ${syncUpdated?.id}`
                    //     )
                    // }

                    // Handling INSERT operation
                    if (
                        syncData.operation === 'INSERT' &&
                        syncSent?.data?.id !== null &&
                        syncDataJSON.updated_at < syncSent.data.updated_at
                    ) {
                        await syncHandler(
                            syncData.table_name,
                            'UPDATE',
                            syncSent.data
                        )
                        console.log(
                            `${name}: Inserção e atualização ok! id: ${syncSent?.data?.id}`
                        )
                    }
                    console.log({
                        dataUpdatedAt: syncDataJSON.updated_at,
                        authUpdatedAt: syncSent?.data?.updated_at,
                    })
                    const delay = (time: number): Promise<void> => {
                        return new Promise((resolve) => {
                            setTimeout(resolve, time)
                        })
                    }
                    await delay(100)
                    continue
                } catch (err) {
                    if (
                        err?.response?.data?.code === 'P2002' ||
                        err?.response?.data?.count === 0
                    ) {
                        //Ja enviado
                        await syncRepo.update(syncData.id, {
                            status: 'SENT',
                            message: JSON.stringify(err?.response?.data ?? {}),
                        })
                        continue
                    }
                    console.log(
                        `${name}: Falha ao processar id: ${syncData.id}.`,
                        err?.response?.data
                    )
                    console.log(err?.response)
                    console.log(
                        `${name}: Processamento interrompido devido a erro.`
                    )

                    await syncRepo.update(syncData.id, {
                        status: 'ERROR',
                        message: JSON.stringify(err?.response?.data ?? {}),
                    })
                    return BackgroundFetch.BackgroundFetchResult.Failed // Stop processing
                }
            }

            return BackgroundFetch.BackgroundFetchResult.NewData
        } catch (err) {
            console.log(`${name}: Falha interna.`, err?.response?.data)
            return BackgroundFetch.BackgroundFetchResult.Failed
        }
    }

    return { name, execute, syncHandler }
}
