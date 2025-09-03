import { AppDataSource } from '@/db/source'
import { TABFOLLOW_APP } from '@/db/tables/tabfollow_app'
import { TABUSER } from '@/db/tables/tabuser'
import { TABVIAGEM_ETAPA_RESP } from '@/db/tables/tabviagem_etapa_resp'
import { registrationsService } from '@/services/registrations'
import { travelsStepService } from '@/services/travel-step'
import { travelStepOccurrenceService } from '@/services/travel-step-occurrence'
import { travelsStepResponseService } from '@/services/travel-step-response'
import { travelsService } from '@/services/travels'
import {
    ITravel,
    ITravelStep,
    ITravelStepOccurrence,
    ITravelStepResp,
} from '@/types/entities/travel'
import { formatDateToSQL } from '@/utils/formatters/format-date-time'
import { ILocation, isWithinRange } from '@/utils/helpers/location-distance'
import { stateToUf } from '@/utils/helpers/state-to-uf'
import * as BackgroundFetch from 'expo-background-fetch'
import * as ExpoLocation from 'expo-location'
import { Not } from 'typeorm'

export default function Location(dependencies: any) {
    const {
        accountInfo,
        isThirdParty,
        insertLocationAsync,
        isErrorInsertLocation,
        setTaskMessages,
    } = dependencies

    function formatAddress(reverseGeocode: any) {
        return {
            cidade: reverseGeocode[0].subregion as string,
            uf: stateToUf(reverseGeocode[0].region as string),
            rua: `${reverseGeocode[0].street}, ${reverseGeocode[0].district}`,
        }
    }

    function handleError(message: string, error?: any) {
        setTaskMessages({
            type: 'error',
            message: message,
            error_message: error?.toString(),
        })
    }

    const handleTravelLocation = async (location) => {
        try {
            const cpf_motorista = accountInfo?.user?.cpf
            const travels: ITravel[] | any = await travelsService.getAll({
                cpf_motorista,
                isThirdParty,
            })

            const currActiveTravel: ITravel | any = travels.find(
                (travel: ITravel) =>
                    travel?.app_situacao === 1 || travel?.app_situacao === 2
            )
            const steps: ITravelStep[] | any = await travelsStepService.getAll(
                currActiveTravel?.noviagem,
                currActiveTravel?.id_company,
                isThirdParty
            )
            const stepResps: ITravelStepResp[] | any =
                await travelsStepResponseService.getAll(
                    currActiveTravel?.noviagem,
                    currActiveTravel?.id_company,
                    isThirdParty
                )

            const currActiveStepResp = stepResps.find(
                (stepResp) => stepResp?.concluido !== 'T'
            )

            const isInLocal = currActiveStepResp?.tipo === 1
            const isOutLocal = currActiveStepResp?.tipo === 2
            const isLast = currActiveStepResp?.tipo === 3
            const currActiveStep = steps.find(
                (step) => step?.sequencia === currActiveStepResp?.item
            )

            const stepLocation: ILocation = {
                latitude: parseFloat(currActiveStep?.latitude),
                longitude: parseFloat(currActiveStep?.longitude),
            }

            const currentLocation: ILocation = {
                latitude: parseFloat(location?.latitude),
                longitude: parseFloat(location?.longitude),
            }

            const range = 100

            console.log(
                'is within range: ',
                isWithinRange(stepLocation, currentLocation, range),
                ' isInLocal: ',
                isInLocal,
                ' isOutLocal: ',
                isOutLocal
            )

            if (
                isWithinRange(stepLocation, currentLocation, range) &&
                isInLocal
            ) {
                handleUpdateStep(
                    stepResps,
                    currActiveTravel,
                    currActiveStep,
                    location
                )
            }

            if (
                !isWithinRange(stepLocation, currentLocation, range) &&
                (isOutLocal || isLast)
            ) {
                handleUpdateStep(
                    stepResps,
                    currActiveTravel,
                    currActiveStep,
                    location
                )
            }
        } catch (error) {
            console.log(error)
        }
    }

    const handleUpdateStep = (
        stepResps: ITravelStepResp[] | any,
        currTravel: ITravel | any,
        currStep: ITravelStep | any,
        location: {
            latitude: string
            longitude: string
        }
    ) => {
        try {
            const currentStepResps = stepResps?.filter(
                (resp) => resp?.item === currStep?.sequencia
            )

            const canAdvance =
                currStep?.app_situacao === 1 &&
                !currentStepResps?.every((resp) => resp.concluido == 'T')

            if (canAdvance) {
                handleSteps(stepResps, currTravel, currStep, location)
            }
        } catch (error) {
            console.log(error)
        }
    }

    async function handleSteps(
        stepResps: ITravelStepResp[] | any,
        currTravel: ITravel | any,
        currStep: ITravelStep | any,
        location: {
            latitude: string
            longitude: string
        }
    ) {
        try {
            await handleAdvanceStep(currStep, location)

            const newStepResps = await travelsStepResponseService.getAll(
                currTravel?.noviagem,
                currTravel?.id_company,
                isThirdParty
            )

            const currStepResps = newStepResps.filter(
                (resp: TABVIAGEM_ETAPA_RESP) =>
                    resp?.item === currStep?.sequencia
            )

            const newOccurrences = await travelStepOccurrenceService.getAll(
                currTravel?.noviagem,
                currTravel?.id_company,
                isThirdParty
            )

            await handleFollowUp(
                stepResps,
                currTravel,
                currStep,
                currStepResps,
                location,
                newOccurrences
            )
        } catch (error: any) {
            console.log(error)
        }
    }

    async function handleAdvanceStep(
        currStep: ITravelStep,
        location: { latitude: string; longitude: string }
    ) {
        try {
            const { latitude, longitude } = location
            await travelsStepResponseService.advance({
                noviagem: currStep?.noviagem,
                km: null,
                latitude,
                longitude,
            })
        } catch (error) {
            console.log(error)
        }
    }

    async function handleFollowUp(
        stepResps: ITravelStepResp[] | any,
        currTravel: ITravel | any,
        currStep: ITravelStep | any,
        currStepResps: ITravelStepResp[] | any,
        location: {
            latitude: string
            longitude: string
        },
        occurrences?: ITravelStepOccurrence[]
    ) {
        try {
            const stepRespsNames = await travelsStepResponseService.getNames(
                currTravel?.id_company
            )
            const registrationEmails = await registrationsService.emails.getAll(
                {
                    nocli: currTravel?.nocli_tom,
                    id_company: currTravel?.id_company,
                    isThirdParty,
                }
            )

            const currentStepResps = stepResps?.filter(
                (resp) => resp?.item === currStep?.sequencia
            )
            const concludedStepResps = currentStepResps.filter(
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
            //     await handleFollowFleet(
            //         stepResps,
            //         currTravel,
            //         currStep,
            //         currStepResps,
            //         location,
            //         occurrences
            //     )
            //     return
            // }

            const data = {
                isThirdParty,
                travel: currTravel,
                step: currStep,
                stepResps: currStepResps,
                stepRespsNames,
                lastResp: lastResp,
                latitude: location?.latitude,
                longitude: location?.longitude,
                occurrences,
                registrationEmails,
            }
            const follow = {
                id_user: user?.id_user,
                id_company: currTravel?.id_company,
                noviagem: currTravel?.noviagem,
                itemetapa: lastResp?.itemetapa,
                item: lastResp?.item,
                tipo: lastResp?.tipo,
                data: encodeURIComponent(JSON.stringify(data)),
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
        } catch (error: any) {
            console.log(error)
        }
    }

    // async function handleFollowFleet(
    //     stepResps: ITravelStepResp[] | any,
    //     currTravel: ITravel | any,
    //     currStep: ITravelStep | any,
    //     currStepResps: ITravelStepResp[] | any,
    //     location: {
    //         latitude: string
    //         longitude: string
    //     },
    //     occurrences?: ITravelStepOccurrence[]
    // ) {
    //     try {
    //         const stepRespsNames = await travelsStepResponseService.getNames(
    //             currTravel?.id_company
    //         )
    //         const registrationEmails = await registrationsService.emails.getAll(
    //             {
    //                 nocli: currTravel?.nocli_tom,
    //                 id_company: currTravel?.id_company,
    //                 isThirdParty,
    //             }
    //         )

    //         const currentStepResps = stepResps?.filter(
    //             (resp) => resp?.item === currStep?.sequencia
    //         )
    //         const concludedStepResps = currentStepResps.filter(
    //             (resp: ITravelStepResp) => resp?.concluido === 'T'
    //         )

    //         const lastResp = concludedStepResps[concludedStepResps.length - 1]
    //         const { html } = await travelsHTML.followUp({
    //             isThirdParty,
    //             motorista: currTravel?.nommot,
    //             placacav: currTravel?.placacav,
    //             processocliente: currStep?.processocliente,
    //             nocontainner: currStep?.nocontainner,
    //             nomcli_tom: currTravel?.nomcli_tom,
    //             rota:
    //                 currTravel?.nomcid_ori +
    //                 '/' +
    //                 currTravel?.ufcid_ori +
    //                 ' - ' +
    //                 currTravel?.nomcid_dest +
    //                 '/' +
    //                 currTravel?.ufcid_dest,
    //             lista_nf: currStep?.lista_nf,
    //             lista_cte: currStep?.lista_cte,
    //             lista_mdfe: currStep?.lista_mdfe,
    //             stepResps: currStepResps,
    //             stepRespsNames,
    //             lastResp: lastResp,
    //             etapa: currStep?.nometapa,
    //             latitude: location?.latitude,
    //             longitude: location?.longitude,
    //             occurrences,
    //         })

    //         if (!html) {
    //             console.log('Nao foi possivel enviar follow UP, html: ', html)
    //             return
    //         }

    //         const toSend = registrationEmails.map(
    //             (item: IRegistrationEmail | any, index: number) => {
    //                 if (item.tipoemail === 'FOLLOW UP') {
    //                     return item?.email
    //                 }
    //             }
    //         )

    //         const request = {
    //             from: 'suporte@mmsoftwares.com.br',
    //             to: toSend,
    //             subject: `Acompanhamento de Viagem - PROCESSO: ${currStep?.processocliente} ${currStep?.nocontainner ? ` - CONTAINER: ${currStep?.nocontainner}` : ''}`,
    //             html,
    //         }

    //         await axios.post('https://api.resend.com/emails', request, {
    //             headers: {
    //                 Authorization: `Bearer re_44iXvwdf_2VAuoyUiBhUe22kutyPJuhQA`,
    //             },
    //         })
    //     } catch (error) {
    //         console.log('handleFollowFleet: ', error)
    //     }
    // }

    async function execute({ data, error }: any) {
        setTaskMessages({
            type: 'info',
            message: 'Obtendo localização...',
        })

        if (error) {
            handleError(
                'Falha ao obter localização. Verifique as permissões e a conexão!',
                error
            )
            return BackgroundFetch.BackgroundFetchResult.Failed
        }

        if (!data) {
            handleError(
                'Falha ao obter localização. Verifique as permissões e a conexão!',
                error
            )
            return BackgroundFetch.BackgroundFetchResult.Failed
        }

        const location = data && data[0]?.coords ? data : []

        const reverseGeocode = await ExpoLocation.reverseGeocodeAsync(
            location[0]?.coords
        )
        const vehicle = accountInfo?.user.vehicles?.find(
            (vehicle: any) => vehicle.vehicleType === 'TRACAO'
        )
        const plate = vehicle?.plate
        const date = formatDateToSQL(new Date())
        const address = formatAddress(reverseGeocode)

        const insertLocation = {
            placa: plate,
            latitude: location.coords.latitude.toString(),
            longitude: location.coords.longitude.toString(),
            dataposicao: date,
            datareg: date,
            cidade: address.cidade,
            uf: address.uf,
            rua: address.rua,
        }

        if (!plate || !location || !location.coords || !reverseGeocode) {
            handleError(
                'Falha ao obter localização. Verifique as permissões e a conexão!',
                error
            )
            return BackgroundFetch.BackgroundFetchResult.Failed
        }

        handleTravelLocation(insertLocation)

        try {
            const result = await insertLocationAsync(insertLocation)
            if (isErrorInsertLocation) {
                handleError(
                    'Falha ao enviar localização. Verifique as permissões e a conexão!',
                    result
                )
                return BackgroundFetch.BackgroundFetchResult.Failed
            }
            setTaskMessages({
                type: 'success',
                message: 'Localização enviada com sucesso!',
            })
            return BackgroundFetch.BackgroundFetchResult.NewData
        } catch (err) {
            handleError(
                'Falha ao enviar localização. Verifique as permissões e a conexão!',
                err
            )
            return BackgroundFetch.BackgroundFetchResult.Failed
        }
    }

    return {
        name: 'TASK_LOCATION',
        execute,
    }
}
