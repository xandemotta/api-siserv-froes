import { executeQuery } from '../../config/database.js'
import { dateAndTime, dateFirebird } from '../../utils/formatDate.js'

async function updateManutPrevItem(req, res) {
    try {
        const {
            nomanutprev,
            item,
            notipmanutprev,
            usuario,
            kmant,
            intervalo,
            dataagend,
            realizado,
            kmmanutreal,
            datamanutreal,
            nomanut,
            nomanut_pro,
            itemmanut,
            nopro,
            notipmanut,
            app_situacao,
            app_sync,
            datasincapp,
            protocolo,
            imagem,
            motivocancelado,
            nointegrador,
            cancelado,
        } = req.body

        if (!nomanutprev) {
            return res.status(500).send({
                error: true,
                retorno_mm:
                    'Precisa informar o número da manutenção preventiva.',
            })
        }

        if (!item) {
            return res.status(500).send({
                error: true,
                retorno_mm: 'Precisa informar o item da manutenção preventiva.',
            })
        }

        let data = new Date()
        let dataAtual = await dateFirebird(data)

        let ssql = ` UPDATE `
        ssql += ` tabmanutprev_item `

        ssql += ` SET `

        ssql += `   tabmanutprev_item.notipmanutprev = ${notipmanutprev}, `

        kmant ? (ssql += `   tabmanutprev_item.kmant = ${kmant}, `) : ''
        intervalo
            ? (ssql += `   tabmanutprev_item.intervalo = ${intervalo}, `)
            : ''
        dataagend
            ? (ssql += `   tabmanutprev_item.dataagend = '${dataagend}', `)
            : ''
        realizado
            ? (ssql += `   tabmanutprev_item.realizado = '${realizado}', `)
            : ''
        kmmanutreal
            ? (ssql += `   tabmanutprev_item.kmmanutreal = ${kmmanutreal}, `)
            : ''
        datamanutreal
            ? (ssql += `   tabmanutprev_item.datamanutreal = '${datamanutreal}', `)
            : ''
        nomanut ? (ssql += `   tabmanutprev_item.nomanut = ${nomanut}, `) : ''
        nomanut_pro
            ? (ssql += `   tabmanutprev_item.nomanut_pro = ${nomanut_pro}, `)
            : ''
        itemmanut
            ? (ssql += `   tabmanutprev_item.itemmanut = ${itemmanut}, `)
            : ''
        nopro ? (ssql += `   tabmanutprev_item.nopro = ${nopro}, `) : ''

        ssql += `   tabmanutprev_item.dataalt = '${dataAtual}', `

        notipmanut
            ? (ssql += `   tabmanutprev_item.notipmanut = ${notipmanut}, `)
            : ''
        app_situacao
            ? (ssql += `   tabmanutprev_item.app_situacao = ${app_situacao}, `)
            : ''
        app_sync
            ? (ssql += `   tabmanutprev_item.app_sync = '${app_sync}', `)
            : ''
        datasincapp
            ? (ssql += `   tabmanutprev_item.datasincapp = '${datasincapp}', `)
            : ''
        protocolo
            ? (ssql += `   tabmanutprev_item.protocolo = '${protocolo}', `)
            : ''
        imagem ? (ssql += `   tabmanutprev_item.imagem = '${imagem}', `) : ''
        motivocancelado
            ? (ssql += `   tabmanutprev_item.motivocancelado = '${motivocancelado}', `)
            : ''
        nointegrador
            ? (ssql += `   tabmanutprev_item.nointegrador = ${nointegrador}, `)
            : ''
        cancelado
            ? (ssql += `   tabmanutprev_item.cancelado = '${cancelado}'`)
            : ''

        ssql += `   tabmanutprev_item.usuario = '${usuario}' `

        ssql += ` WHERE `
        ssql += ` tabmanutprev_item.nomanutprev = ${nomanutprev}`
        ssql += ` AND `
        ssql += ` tabmanutprev_item.item = ${item} `

        ssql += ` returning `

        ssql += ` tabmanutprev_item.nomanutprev, `
        ssql += ` tabmanutprev_item.notipmanutprev, `
        ssql += ` tabmanutprev_item.item, `
        ssql += ` tabmanutprev_item.usuario, `
        ssql += ` tabmanutprev_item.kmant, `
        ssql += ` tabmanutprev_item.intervalo, `
        ssql += ` tabmanutprev_item.dataagend, `
        ssql += ` tabmanutprev_item.realizado, `
        ssql += ` tabmanutprev_item.kmmanutreal, `
        ssql += ` tabmanutprev_item.datamanutreal, `
        ssql += ` tabmanutprev_item.nomanut, `
        ssql += ` tabmanutprev_item.datareg, `
        ssql += ` tabmanutprev_item.nomanut_pro, `
        ssql += ` tabmanutprev_item.itemmanut, `
        ssql += ` tabmanutprev_item.nopro, `
        ssql += ` tabmanutprev_item.dataalt, `
        ssql += ` tabmanutprev_item.notipmanut, `
        ssql += ` tabmanutprev_item.app_situacao, `
        ssql += ` tabmanutprev_item.app_sync, `
        ssql += ` tabmanutprev_item.dataenvioapp, `
        ssql += ` tabmanutprev_item.datasincapp, `
        ssql += ` tabmanutprev_item.protocolo, `
        ssql += ` tabmanutprev_item.imagem, `
        ssql += ` tabmanutprev_item.motivocancelado, `
        ssql += ` tabmanutprev_item.nointegrador, `
        ssql += ` tabmanutprev_item.cancelado `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                return res.status(500).json(err)
            } else {
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        return res.sendStatus(500)
    }
}

export { updateManutPrevItem }
