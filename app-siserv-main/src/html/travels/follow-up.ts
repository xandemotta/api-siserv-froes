import { httpClient } from '@/lib/axios/http-client'
import { ITravelStepOccurrence, ITravelStepResp } from '@/types/entities/travel'

export async function followUp(props: {
    isThirdParty?: boolean
    stepResps: ITravelStepResp[]
    stepRespsNames: any
    lastResp: ITravelStepResp
    motorista: string
    lista_nf: string
    lista_cte: string
    lista_mdfe: string
    nocontainner: string
    nomcli_tom: string
    placacav: string
    processocliente: string
    rota: string
    etapa: string
    longitude: string
    latitude: string
    occurrences: ITravelStepOccurrence[]
}) {
    const {
        isThirdParty,
        stepResps,
        stepRespsNames,
        lastResp,
        motorista,
        lista_nf,
        lista_cte,
        lista_mdfe,
        nocontainner,
        nomcli_tom,
        placacav,
        processocliente,
        rota,
        etapa,
        longitude,
        latitude,
        occurrences,
    } = props

    const currentStepRespNames = {
        0: stepRespsNames[0]?.etapa_descr0,
        1: stepRespsNames[0]?.etapa_descr1,
        2: stepRespsNames[0]?.etapa_descr2,
        3: stepRespsNames[0]?.etapa_descr3,
    }

    let followUp = `<!DOCTYPE html>`
    followUp += `<html>`
    followUp += `<head>`
    followUp += `<meta charset="UTF-8">`
    followUp += `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
    followUp += `<title>Acompanhamento de etapas</title>`
    followUp += `</head>`
    followUp += `<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f8f8f8;">`

    // Main Table
    followUp += `<table align="center" width="100%" style="max-width: 600px; margin: auto; background-color: #ffffff; border: 1px solid #dddddd; border-radius: 8px;">`

    // Header
    followUp += `<tr>`
    followUp += `<td style="padding: 20px; text-align: center; background-color: #008000; color: #ffffff; border-radius: 8px 8px 0 0;">`
    followUp += `<h1 style="margin: 0; font-size: 24px;">Acompanhamento de etapas</h1>`
    followUp += `</td>`
    followUp += `</tr>`

    // Details Section
    followUp += `<tr>`
    followUp += `<td style="padding: 20px; text-align: left; color: #333333; font-size: 16px; line-height: 1.6;">`
    followUp += `<table width="100%" style="table-layout: fixed;">`

    followUp += `<tr>`
    followUp += `<td width="50%" style="vertical-align: top; padding-right: 10px;">`
    motorista
        ? (followUp += `<h2 style="font-size: 18px; margin: 0;">Nome do Motorista:</h2>`)
        : null
    motorista
        ? (followUp += `<p style="margin: 5px 0;">${motorista}</p>`)
        : null
    placacav
        ? (followUp += `<h2 style="font-size: 18px; margin: 20px 0 0;">Placa Cavalo:</h2>`)
        : null
    placacav ? (followUp += `<p style="margin: 5px 0;">${placacav}</p>`) : null
    nomcli_tom
        ? (followUp += `<h2 style="font-size: 18px; margin: 20px 0 0;">Nome Cliente:</h2>`)
        : null
    nomcli_tom
        ? (followUp += `<p style="margin: 5px 0;">${nomcli_tom}</p>`)
        : null
    processocliente
        ? (followUp += `<h2 style="font-size: 18px; margin: 20px 0 0;">Processo Cliente:</h2>`)
        : null
    processocliente
        ? (followUp += `<p style="margin: 5px 0;">${processocliente}</p>`)
        : null
    nocontainner
        ? (followUp += `<h2 style="font-size: 18px; margin: 20px 0 0;">Container:</h2>`)
        : null
    nocontainner
        ? (followUp += `<p style="margin: 5px 0;">${nocontainner}</p>`)
        : null
    followUp += `</td>`

    followUp += `<td width="50%" style="vertical-align: top; padding-left: 10px;">`
    rota
        ? (followUp += `<h2 style="font-size: 18px; margin: 0;">Rota Viagem:</h2>`)
        : null
    rota ? (followUp += `<p style="margin: 5px 0;">${rota}</p>`) : null
    lista_nf
        ? (followUp += `<h2 style="font-size: 18px; margin: 20px 0 0;">Lista de NFs:</h2>`)
        : null
    lista_nf ? (followUp += `<p style="margin: 5px 0;">${lista_nf}</p>`) : null
    lista_cte
        ? (followUp += `<h2 style="font-size: 18px; margin: 20px 0 0;">Lista de CTe:</h2>`)
        : null
    lista_cte
        ? (followUp += `<p style="margin: 5px 0;">${lista_cte}</p>`)
        : null
    lista_mdfe
        ? (followUp += `<h2 style="font-size: 18px; margin: 20px 0 0;">Lista de MDFe:</h2>`)
        : null
    lista_mdfe
        ? (followUp += `<p style="margin: 5px 0;">${lista_mdfe}</p>`)
        : null
    followUp += `</td>`
    followUp += `</tr>`

    // Steps Section
    followUp += `<tr>`
    followUp += `<td colspan="2" style="padding: 20px 0; text-align: center;">`
    etapa
        ? (followUp += `<h2 style="font-size: 18px; margin: 0;">Etapa: ${etapa}</h2>`)
        : null
    followUp += `<table style="width: 100%; text-align: center;">`
    followUp += `<tr>`
    followUp += `<div style="width: 100%; padding: 10px;">`

    //TRUCK Line
    let truckHTML = ``
    truckHTML += `<table style="width: 100%; text-align: center; border-collapse: collapse; margin: 0 auto;">`
    truckHTML += `<tr id="truck-line-section" style="display: flex; align-items: center; justify-content: space-between; width: 100%; text-align: center;">`
    stepResps.forEach((stepResp: ITravelStepResp, index) => {
        const isConcluded = stepResp?.concluido === 'T'
        const isLast = stepResp?.tipo === lastResp?.tipo
        const truckIcon = isConcluded ? 'truck-fast-green' : 'truck-fast'
        const lineColor = isConcluded ? '#008000' : '#ddd'
        const truckOpacity = isConcluded && isLast ? '100%' : '40%'
        if (index !== 0) {
            truckHTML += `<td style="width: 100%; align-self: center;">`
            truckHTML += `<div style="height: 8px; border-radius: 4px; background-color: ${lineColor}; opacity: 40%; align-self: center;"></div>`
            truckHTML += `</td>`
        }
        truckHTML += `<td style="opacity: ${truckOpacity}; align-self: center;">`
        truckHTML += `<img width="32" height="32" src="http://mmsoftwares.com.br/assets/img/${truckIcon}.png" alt="Truck Icon" />`
        truckHTML += `</td>`
    })
    truckHTML += `</tr>`

    truckHTML += `<tr style="display: flex; align-items: center; justify-content: space-between; width: 100%; text-align: center;">`
    stepResps.forEach((stepResp: ITravelStepResp, index) => {
        const middleIndex = Math.floor(stepResps.length / 2)
        const isFirst = index === 0
        const isLast = index === stepResps.length - 1

        truckHTML += `<td style="font-size: 14px; width: 100%; ${isFirst ? 'text-align: start;' : isLast ? 'text-align: end;' : ''}">`
        truckHTML += `${currentStepRespNames[stepResp?.tipo]}`
        truckHTML += `</td>`
        if (!isLast) {
            if (index === middleIndex - 1) {
                truckHTML += ` <td style="width: 50%;"></td> `
            } else {
                truckHTML += ` <td style="width: 25%;"></td> `
            }
        }
    })
    truckHTML += `</tr>`
    truckHTML += `</table>`

    try {
        const result = await httpClient?.post('/generators/htmltoimage', {
            html: truckHTML,
        })

        console.log({ truckHTML })

        // console.log(result?.data)

        const link = result?.data?.url

        followUp += `<tr>`
        followUp += `<td colspan="2" style="padding: 10px;">`
        followUp += `<div style="width: 100%; height: 100%; border: 1px solid #ddd; border-radius: 8px; overflow: hidden;">`
        followUp += `<img width="450" height="150" src="${link}" alt="truck-line-image">`
        followUp += `</div>`
        followUp += `</td>`
        followUp += `</tr>`
    } catch (error) {
        console.log('/generators/htmltoimage', error)
    }

    //End of truck line

    followUp += `</div>`
    followUp += `</tr>`
    followUp += `</table>`
    followUp += `</td>`
    followUp += `</tr>`

    // Map Section
    followUp += `<tr>`
    followUp += `<td colspan="2" style="padding: 10px;">`
    followUp += `<div style="width: 100%; height: 100%; border: 1px solid #ddd; border-radius: 8px; overflow: hidden;">`
    followUp += `<img width="600" height="400" src="https://maps.geoapify.com/v1/staticmap?style=osm-bright&width=600&height=400&center=lonlat:${longitude},${latitude}&zoom=14&marker=lonlat:${longitude},${latitude};color:%23ff0000;size:medium&apiKey=262859d06f6d4b9a8da0fd65f7e183cd" alt="Map">`
    followUp += `</div>`
    followUp += `</td>`
    followUp += `</tr>`

    // Footer
    followUp += `<tr>`
    followUp += `<td style="padding: 20px; text-align: center; background-color: #f1f1f1; border-top: 1px solid #dddddd;">`
    followUp += `<p style="margin: 0; font-size: 14px; color: #666666;">Desenvolvido por <a href="https://www.mmsoftwares.com.br" style="color: #007BFF; text-decoration: none;" target="_blank">MM Softwares</a></p>`
    followUp += `</td>`
    followUp += `</tr>`

    followUp += `</table>`
    followUp += `</body>`
    followUp += `</html>`

    return { truckHTML, html: followUp }
}
