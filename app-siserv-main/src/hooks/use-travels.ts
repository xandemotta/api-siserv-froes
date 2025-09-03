import { useQuery } from '@tanstack/react-query'

import { useNotification } from '@/contexts/notifications-context'
import { useThirdParty } from '@/contexts/third-party-context'
import { AppDataSource } from '@/db/source'
import { TABSYNC } from '@/db/tables/tabsync'
import { TABUSER } from '@/db/tables/tabuser'
import { TABVIAGEM } from '@/db/tables/tabviagem'
import { TABVIAGEM_COMPR } from '@/db/tables/tabviagem_compr'
import { TABVIAGEM_ETAPA } from '@/db/tables/tabviagem_etapa'
import { TABVIAGEM_ETAPA_RESP } from '@/db/tables/tabviagem_etapa_resp'
import { TABVIAGEM_OCORRENCIA } from '@/db/tables/tabviagem_ocorrencia'
import { travelsService } from '@/services/travels'
import { useTravelNotificationStore } from '@/stores/travels/use-travel-notification-store'
import { ITravel } from '@/types/entities/travel'
import { isValidCPF } from '@/utils/helpers/is-valid-cpf'
import { useEffect, useState } from 'react'
import { Not } from 'typeorm'
import { useAuth } from './useAuth'

export function useTravels() {
    const { isThirdParty } = useThirdParty()
    const { accountInfo } = useAuth()
    const cpf_valid = isValidCPF(accountInfo?.user.cpf)
    const [lastNotifiedTravel, setLastNotifiedTravel] = useState<number | null>(
        null
    )
    const { showNotification } = useNotification()

    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: [
            '/viagem/listarViagens',
            { cpf_motorista: cpf_valid ? accountInfo?.user?.cpf : null },
        ],
        queryFn: () =>
            travelsService.getAll({
                cpf_motorista: accountInfo?.user?.cpf,
                isThirdParty,
            }),
    })

    const sendNotification = async (newTravel: ITravel) => {
        // Lógica para enviar notificação
        console.log('Nova viagem detectada!')

        const title = newTravel?.nfaemp
            ? `🚛 Viagem Disponível - ${newTravel?.nfaemp}`
            : `🚛 Viagem Disponível`
        const hasOrigin = newTravel?.nomcid_ori && newTravel?.ufcid_ori
        const hasDest = newTravel?.nomcid_dest && newTravel?.ufcid_dest

        const hasWeight = newTravel?.peso_carga ?? false
        const hasValue = newTravel?.vlr_mot ?? false

        var message = ``

        hasOrigin
            ? (message += `📍 Origem: ${newTravel?.nomcid_ori} / ${newTravel?.ufcid_ori}\n`)
            : ''
        hasDest
            ? (message += `🎯 Destino: ${newTravel?.nomcid_dest} / ${newTravel?.ufcid_dest}\n`)
            : ''
        message += `\n`
        hasWeight ? (message += `📦 Peso: ${newTravel?.peso_carga} kg\n`) : ''
        hasValue
            ? (message += `💰 Valor do Frete: R$ ${newTravel?.vlr_mot}\n`)
            : ''

        await showNotification(title, message)
    }

    useEffect(() => {
        if (data && data?.length > 0) {
            const { lastNotifiedTravel, updateLastNotifiedTravel } =
                useTravelNotificationStore.getState()

            const sortedData = [...data].sort((a, b) =>
                isThirdParty ? b?.id - a?.id : b?.noviagem - a?.noviagem
            )

            const latestTravel = sortedData[0]

            if (
                (isThirdParty && latestTravel?.id !== lastNotifiedTravel) ||
                (!isThirdParty && latestTravel?.noviagem !== lastNotifiedTravel)
            ) {
                if (latestTravel?.app_situacao == 0) {
                    sendNotification(latestTravel)
                    updateLastNotifiedTravel(
                        isThirdParty ? latestTravel?.id : latestTravel?.noviagem
                    )
                }
            }
        }
    }, [data, isThirdParty])
    const getTravel = async (travel: ITravel) => {
        try {
            const travelRepository = AppDataSource.getRepository(TABVIAGEM)
            const travelResult = await travelRepository.findOneBy({
                id: travel.id,
                id_company: travel.id_company,
                noviagem: travel.noviagem,
            })

            if (travelResult && travelResult.id_sync !== null) {
                const syncRepository = AppDataSource.getRepository(TABSYNC)
                await syncRepository.insert({
                    table_name: 'TABVIAGEM',
                    operation: 'SELECT',
                    data: JSON.stringify(travelResult),
                    status: 'PENDING',
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                })
            }
            return travelResult
        } catch (error) {
            console.log('getTravel: ', error)
        }
    }

    const saveTravel = async (travel: ITravel) => {
        try {
            const where = isThirdParty
                ? { third_party: true }
                : { access_token: Not(null) as unknown as string }
            const user = await AppDataSource.getRepository(TABUSER).findOne({
                where,
                order: {
                    last_login: 'DESC',
                },
            })
            const travelsRepository = AppDataSource.getRepository(TABVIAGEM)
            const result: any = await travelsRepository.find({
                where: {
                    noviagem: travel.noviagem,
                    id_company: travel.id_company,
                },
            })

            if (result.length == 0 || !result[0]?.noviagem) {
                try {
                    let travelToSave = travel
                    travelToSave['id_user'] = user?.id_user

                    const newTravel = new TABVIAGEM()
                    Object.assign(newTravel, travelToSave)

                    const saveResult = await travelsRepository.save(newTravel)

                    console.log(
                        'saveTravel: ',
                        'Success!',
                        travelToSave?.noviagem
                    )

                    return saveResult
                } catch (error) {
                    console.log('saveTravel: ', 'Failed.')
                    console.log(error)
                }
            } else {
                console.log('Viagem ja existente')
            }

            return result

            // else {
            //     console.log('saveTravel: ', 'Updating...')
            //     await updateTravel(travel)
            // }
        } catch (error) {
            console.log('saveTravel(): ', error)
        }
    }

    const removeTravel = async (travel: ITravel) => {
        try {
            const travelsRepository = AppDataSource.getRepository(TABVIAGEM)
            const travelStepsRepository =
                AppDataSource.getRepository(TABVIAGEM_ETAPA)

            const travelStepResps =
                AppDataSource.getRepository(TABVIAGEM_ETAPA_RESP)
            const travelOccurrences =
                AppDataSource.getRepository(TABVIAGEM_OCORRENCIA)
            const travelReceipts = AppDataSource.getRepository(TABVIAGEM_COMPR)
            const tabsync = AppDataSource.getRepository(TABSYNC)

            console.log(await travelsRepository.find())

            const travelToRemove = await travelsRepository.findOneBy({
                noviagem: travel?.noviagem,
                id_company: travel?.id_company,
            })

            const receiptsToRemove = await travelReceipts.find({
                where: {
                    noviagem: travel?.noviagem,
                    id_company: travel?.id_company,
                },
            })
            const stepsToRemove = await travelStepsRepository.find({
                where: {
                    noviagem: travel?.noviagem,
                    id_company: travel?.id_company,
                },
            })
            const stepRespsToRemove = await travelStepResps.find({
                where: {
                    noviagem: travel?.noviagem,
                    id_company: travel?.id_company,
                },
            })

            const stepOccurencesToRemove = await travelOccurrences.find({
                where: {
                    noviagem: travel?.noviagem,
                    id_company: travel?.id_company,
                },
            })

            // const tabSyncToRemove = await tabsync.find({
            //     where: {
            //         table_name: 'TABVIAGEM',
            //         noviagem: travel?.noviagem,
            //         id_company: travel?.id_company,
            //     },
            // })
            await travelReceipts.remove(receiptsToRemove)
            await travelOccurrences.remove(stepOccurencesToRemove)
            await travelStepResps.remove(stepRespsToRemove)
            await travelStepsRepository.remove(stepsToRemove)
            await travelsRepository.remove(travelToRemove)

            console.log(
                'removeTravel',
                'Travel has been removed',
                travel.noviagem,
                travel.id,
                travel.id_company
            )
        } catch (error) {
            console.log(error)
        }
    }

    const updateTravel = async (travel: ITravel) => {
        try {
            travel?.route ? delete travel['route'] : null
            travel?.etapas ? delete travel['etapas'] : null

            const travelsRepository = AppDataSource.getRepository(TABVIAGEM)
            await travelsRepository.update(
                { noviagem: travel?.noviagem, id_company: travel?.id_company },
                travel
            )

            console.log('updateTravel', 'Travel has been updated')
        } catch (error) {
            console.log(error)
        }
    }

    const cancelTravel = async (travel: ITravel) => {
        try {
            const travelsRepository = AppDataSource.getRepository(TABVIAGEM)
            const travelToCancel = await travelsRepository.findOneBy({
                noviagem: travel?.noviagem,
                id_company: travel?.id_company,
            })

            if (!travelToCancel) {
                console.log('Viagem não encontrada para cancelamento')
                return
            }

            travelToCancel.app_situacao = 5

            await travelsRepository.save(travelToCancel)

            console.log(
                `Viagem ${travelToCancel.noviagem} cancelada com sucesso!`
            )
        } catch (error) {
            console.log('Erro ao cancelar a viagem:', error)
        }
    }

    return {
        travels: data ?? [],
        travelsLength: data ? data?.length : 0,
        refetchTravels: refetch,
        isFetchingTravels: isFetching,
        isErrorTravels: isError,
        isLoadingTravels: isLoading,

        getTravel,
        saveTravel,
        updateTravel,
        removeTravel,
        cancelTravel,
    }
}
