import { useRouter } from 'expo-router'
import { useEffect, useState } from 'react'

import { useThirdParty } from '@/contexts/third-party-context'
import { AppDataSource } from '@/db/source'
import { TABFOLLOW_APP } from '@/db/tables/tabfollow_app'
import { TABUSER } from '@/db/tables/tabuser'
import { TABVIAGEM_ETAPA_RESP } from '@/db/tables/tabviagem_etapa_resp'
import { useRegistrationEmails } from '@/hooks/registrations/use-registration-emails'
import { useTravelStepNames } from '@/hooks/use-travel-step-names'
import {
    showErrorMessage,
    showSuccessMessage,
    showWarningMessage,
} from '@/lib/toast/toasts'
import { travelsStepResponseService } from '@/services/travel-step-response'
import {
    ITravel,
    ITravelStep,
    ITravelStepOccurrence,
    ITravelStepResp,
} from '@/types/entities/travel'
import { FIVE_SECONDS_IN_MILLISECONDS } from '@/utils/constants/stale-time'
import { formatDateToSQL } from '@/utils/formatters/format-date-time'
import delay from '@/utils/helpers/delay'
import { Not } from 'typeorm'
import { useLocationController } from '../location/use-location-controller'
import { useTravelDetailController } from './use-travel-detail-controller'

export function useTravelStepController(step: ITravelStep, travel: ITravel) {
    const { isThirdParty } = useThirdParty()
    const { replace } = useRouter()

    const [
        isTravelStepOptionsModalVisible,
        setIsTravelStepOptionsModalVisible,
    ] = useState(false)

    const [isTravelReceiptsModalVisible, setIsTravelReceiptsModalVisible] =
        useState(false)

    const [justify, setJustify] = useState('')

    const { getLocation } = useLocationController()

    const {
        activateStepMutateAsync,
        isPendingActivateStep,

        advanceStepMutateAsync,
        isPendingAdvanceStep,

        cancelStepMutateAsync,
        isPendingCancelStep,

        redeliveryStepMutateAsync,
        isPendingRedeliveryStep,

        occurrenceMutateAsync,
        isPendingOccurrenceStep,
    } = useTravelDetailController(travel)

    const { stepRespsNames } = useTravelStepNames(step?.id_company)

    const { registrationEmails, refetchRegistrationEmails } =
        useRegistrationEmails({
            nocli: travel?.nocli_tom,
            id_company: travel?.id_company,
            isThirdParty,
        })

    async function handleSteps() {
        try {
            await handleAdvanceStep()

            const newStepResps = await travelsStepResponseService.getAll(
                travel?.noviagem,
                travel?.id_company,
                isThirdParty
            )

            console.log(`[${new Date()}]`, 'newStepResps')
            const currStepResps = newStepResps.filter(
                (resp: TABVIAGEM_ETAPA_RESP) => resp?.item === step?.sequencia
            )

            handleFollowUp(currStepResps)
        } catch (error: any) {
            console.log(error)
        }
    }

    async function handleFollowUp(
        currStepResps: ITravelStepResp[] | any,
        occurrences?: ITravelStepOccurrence[] | any
    ) {
        try {
            const currentLocation = await getLocation()
            const lat = currentLocation?.coords?.latitude.toString()
            const long = currentLocation?.coords?.longitude.toString()
            const concludedStepResps = currStepResps.filter(
                (resp: ITravelStepResp) => resp?.concluido === 'T'
            )
            const lastResp = concludedStepResps[concludedStepResps.length - 1]
            const where = isThirdParty
                ? { third_party: true }
                : { access_token: Not(null) as unknown as string }
            const user = await AppDataSource.getRepository(TABUSER).findOne({
                where,
                order: {
                    last_login: 'DESC',
                },
            })

            // if (!isThirdParty) {
            //     await handleFollowFleet(currStepResps, occurrences)
            //     return
            // }

            const newData = {
                isThirdParty,
                travel,
                step,
                stepResps: currStepResps,
                stepRespsNames,
                lastResp: lastResp,
                latitude: lat,
                longitude: long,
                occurrences,
                registrationEmails,
            }

            const follow = {
                id_user: user?.id_user,
                id_company: travel?.id_company,
                noviagem: travel?.noviagem,
                itemetapa: lastResp?.itemetapa,
                item: lastResp?.item,
                tipo: lastResp?.tipo,
                data: encodeURIComponent(JSON.stringify(newData)),
            }

            const existingFollow = await AppDataSource.getRepository(
                TABFOLLOW_APP
            ).findOne({
                where: {
                    id_user: follow?.id_user,
                    id_company: follow?.id_company,
                    noviagem: follow?.noviagem,
                    itemetapa: follow?.itemetapa,
                    item: follow?.item,
                    tipo: follow?.tipo,
                },
            })

            if (existingFollow) {
                console.log(
                    'handleFollowUp: Follow já existe, não será salvo novamente'
                )
                return
            }

            const newFollow = new TABFOLLOW_APP()
            Object.assign(newFollow, follow)
            await AppDataSource.getRepository(TABFOLLOW_APP).save(newFollow)
            console.log('handleFollowUp: ', 'Follow salvo com sucesso')
            showSuccessMessage('Follow salvo com sucesso')
            await delay(2000)
        } catch (error: any) {
            console.log('handleFollowUp: ', error)
        }
    }

    // async function handleFollowFleet(
    //     currStepResps: ITravelStepResp[] | any,
    //     occurrences?: ITravelStepOccurrence[] | any
    // ) {
    //     try {
    //         const currentLocation = await getLocation()
    //         const lat = currentLocation?.coords?.latitude.toString()
    //         const long = currentLocation?.coords?.longitude.toString()
    //         const concludedStepResps = currStepResps.filter(
    //             (resp: ITravelStepResp) => resp?.concluido === 'T'
    //         )
    //         const lastResp = concludedStepResps[concludedStepResps.length - 1]
    //         const { html } = await travelsHTML.followUp({
    //             isThirdParty,
    //             motorista: travel?.nommot,
    //             placacav: travel?.placacav,
    //             processocliente: step?.processocliente,
    //             nocontainner: step?.nocontainner,
    //             nomcli_tom: travel?.nomcli_tom,
    //             rota:
    //                 travel?.nomcid_ori +
    //                 '/' +
    //                 travel?.ufcid_ori +
    //                 ' - ' +
    //                 travel?.nomcid_dest +
    //                 '/' +
    //                 travel?.ufcid_dest,
    //             lista_nf: step?.lista_nf,
    //             lista_cte: step?.lista_cte,
    //             lista_mdfe: step?.lista_mdfe,
    //             stepResps: currStepResps,
    //             stepRespsNames,
    //             lastResp: lastResp,
    //             etapa: step?.nometapa,
    //             latitude: lat,
    //             longitude: long,
    //             occurrences,
    //         })

    //         if (!html) {
    //             showWarningMessage('Aviso', 'Não foi possivel enviar follow UP')
    //             console.log('Nao foi possivel enviar follow UP, html: ', html)
    //             return
    //         }

    //         const toSend = registrationEmails.map(
    //             (item: IRegistrationEmail | any, index: number) => {
    //                 if (item?.tipoemail === 'FOLLOW UP') {
    //                     return item?.email
    //                 }
    //             }
    //         )

    //         const request = {
    //             from: 'suporte@mmsoftwares.com.br',
    //             to: toSend,
    //             subject: `Acompanhamento de Viagem - PROCESSO: ${step?.processocliente} ${step?.nocontainner ? ` - CONTAINER: ${step?.nocontainner}` : ''}`,
    //             html,
    //         }

    //         console.log({ request })

    //         await axios.post('https://api.resend.com/emails', request, {
    //             headers: {
    //                 Authorization: `Bearer re_44iXvwdf_2VAuoyUiBhUe22kutyPJuhQA`,
    //             },
    //         })
    //     } catch (error) {
    //         console.log('handleFollowFleet: ', error)
    //     }
    // }

    // async function handleFollowUp(
    //     currStepResps: ITravelStepResp[] | any,
    //     occurrences?: ITravelStepOccurrence[] | any
    // ) {
    //     try {
    //         console.log(`[${new Date()}]`, 'followUp')
    //         const currentLocation = await getLocation()
    //         const lat = currentLocation?.coords?.latitude.toString()
    //         const long = currentLocation?.coords?.longitude.toString()

    //         const concludedStepResps = currStepResps.filter(
    //             (resp: ITravelStepResp) => resp?.concluido === 'T'
    //         )
    //         const lastResp = concludedStepResps[concludedStepResps.length - 1]

    //         const { html } = await travelsHTML.followUp({
    //             isThirdParty,
    //             motorista: travel?.nommot,
    //             placacav: travel?.placacav,
    //             processocliente: step?.processocliente,
    //             nocontainner: step?.nocontainner,
    //             nomcli_tom: travel?.nomcli_tom,
    //             rota:
    //                 travel?.nomcid_ori +
    //                 '/' +
    //                 travel?.ufcid_ori +
    //                 ' - ' +
    //                 travel?.nomcid_dest +
    //                 '/' +
    //                 travel?.ufcid_dest,
    //             lista_nf: step?.lista_nf,
    //             lista_cte: step?.lista_cte,
    //             lista_mdfe: step?.lista_mdfe,
    //             stepResps: currStepResps,
    //             stepRespsNames,
    //             lastResp: lastResp,
    //             etapa: step?.nometapa,
    //             latitude: lat,
    //             longitude: long,
    //             occurrences,
    //         })

    //         if (!html) {
    //             showWarningMessage('Aviso', 'Não foi possivel enviar follow UP')
    //             console.log('Nao foi possivel enviar follow UP, html: ', html)
    //             return
    //         }

    //         console.log({ registrationEmails })

    //         const toSend = registrationEmails.map(
    //             (item: IRegistrationEmail | any, index: number) => {
    //                 if (item.tipoemail === 'FOLLOW UP') {
    //                     if (
    //                         registrationEmails?.length > 1 &&
    //                         index !== registrationEmails.length - 1
    //                     ) {
    //                         return item.email + ';'
    //                     }
    //                     return item.email
    //                 }
    //             }
    //         )

    //         const request = {
    //             from: 'suporte@mmsoftwares.com.br',
    //             to: toSend.join(),
    //             subject: `Acompanhamento de Viagem - PROCESSO: ${step?.processocliente} ${step?.nocontainner ? ` - CONTAINER: ${step?.nocontainner}` : ''}`,
    //             html,
    //         }

    //         await axios.post('https://api.resend.com/emails', request, {
    //             headers: {
    //                 Authorization: `Bearer re_44iXvwdf_2VAuoyUiBhUe22kutyPJuhQA`,
    //             },
    //         })
    //     } catch (error: any) {
    //         console.log('cai no erro')
    //         // console.log(error?.response)
    //     }
    // }

    async function handleActivateStep() {
        try {
            await activateStepMutateAsync({
                noviagem: step?.noviagem,
                id_company: step?.id_company,
                sequencia: step?.sequencia,
            })
        } catch (error) {
            console.log(error)
        }
    }

    async function handleAdvanceStep() {
        try {
            const currentLocation = await getLocation()

            await advanceStepMutateAsync({
                noviagem: step?.noviagem,
                km: null,
                latitude:
                    currentLocation && currentLocation.coords
                        ? currentLocation.coords.latitude.toString()
                        : '',
                longitude:
                    currentLocation && currentLocation.coords
                        ? currentLocation.coords.longitude.toString()
                        : '',
            })
        } catch (error) {
            console.log(error)
        }
    }

    async function handleCancelStep() {
        try {
            const date = new Date()
            const current_date = formatDateToSQL(date)
            await cancelStepMutateAsync({
                noviagem: step?.noviagem,
                sequencia: step?.sequencia,
                cancelar_motivo: justify,
                cancelar_data: current_date,
            })
        } catch (error) {
            console.log(error)
        }
    }

    async function handleRedeliveryStep() {
        const date = new Date()
        const current_date = formatDateToSQL(date)

        try {
            await redeliveryStepMutateAsync({
                noviagem: step?.noviagem,
                id_company: travel?.id_company,
                sequencia: step?.sequencia,
                reentrega_motivo: justify,
                reentrega_data: current_date,
                isThirdParty,
            })
        } catch (error) {
            console.log(error)
        }
    }

    async function handleOccurrenceStep() {
        try {
            const date = new Date()
            const current_date = formatDateToSQL(date)
            const currentLocation = await getLocation()
            if (!currentLocation.coords) {
                showWarningMessage(
                    'Aviso!',
                    'Seu aparelho pode não estar apto para enviar localização. Verifique nas configurações ou tente novamente mais tarde.'
                )
                await delay(FIVE_SECONDS_IN_MILLISECONDS)
            }

            const where = isThirdParty
                ? { third_party: true }
                : { access_token: Not(null) as unknown as string }
            const user = await AppDataSource.getRepository(TABUSER).findOne({
                where,
                order: {
                    last_login: 'DESC',
                },
            })

            await occurrenceMutateAsync({
                noviagem: step?.noviagem,
                id_user: user?.id_user,
                itemetapa: step?.item,
                data: current_date,
                latitude:
                    currentLocation && currentLocation.coords
                        ? currentLocation.coords.latitude.toString()
                        : '',
                longitude:
                    currentLocation && currentLocation.coords
                        ? currentLocation.coords.longitude.toString()
                        : '',
                descricao: justify,
            })

            const newStepResps = await travelsStepResponseService.getAll(
                travel?.noviagem,
                travel?.id_company,
                isThirdParty
            )

            console.log('newStepResps', newStepResps)
            const currStepResps = newStepResps.filter(
                (resp: TABVIAGEM_ETAPA_RESP) => resp?.item === step?.sequencia
            )

            await handleFollowUp(currStepResps)
        } catch (error) {
            console.log(error)
        }
    }

    const handleReceipt = async () => {
        try {
            if (step === null || step === undefined) {
                showErrorMessage(
                    'Falha ao enviar comprovante.',
                    'Não foi possível abrir a tela para envio, por favor tente novamente.'
                )
                return
            }
            let stepJSON = JSON.stringify(step)
            let travelJSON = JSON.stringify(travel)
            let deliveryReceipt = {
                compr_entrega: 'T',
            }
            let deliveryReceiptJSON = JSON.stringify(deliveryReceipt)

            replace(
                `/(drawer)/driver/(travels)/image/${stepJSON}/${travelJSON}/${deliveryReceiptJSON}`
            )
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        refetchRegistrationEmails()
    }, [])

    return {
        isTravelStepOptionsModalVisible,
        setIsTravelStepOptionsModalVisible,

        isTravelReceiptsModalVisible,
        setIsTravelReceiptsModalVisible,

        handleActivateStep,
        isPendingActivateStep,

        handleAdvanceStep,
        isPendingAdvanceStep,

        handleCancelStep,
        isPendingCancelStep,

        handleRedeliveryStep,
        isPendingRedeliveryStep,

        handleOccurrenceStep,
        isPendingOccurrenceStep,

        handleReceipt,
        handleFollowUp,
        handleSteps,

        justify,
        setJustify,
    }
}
