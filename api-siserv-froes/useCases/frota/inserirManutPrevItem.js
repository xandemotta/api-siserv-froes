import { executeQuery } from '../../config/database.js'
import { dateAndTime, dateFirebird } from '../../utils/formatDate.js'

async function inserirManutPrevItem(req, res) {
    try {
        const {
            nomanutprev,
            notipmanutprev,
            usuario,
            kmant,
            intervalo,
            notipmanut,
            app_sync,
        } = req.body

        let data = new Date()
        let dataAtual = await dateFirebird(data)

        let ssql = ` INSERT INTO `
        ssql += ` tabmanutprev_item `

        ssql += ` ( `
        ssql += `   tabmanutprev_item.nomanutprev, `
        ssql += `   tabmanutprev_item.notipmanutprev, `
        ssql += `   tabmanutprev_item.item, `
        ssql += `   tabmanutprev_item.usuario, `
        ssql += `   tabmanutprev_item.kmant, `
        ssql += `   tabmanutprev_item.intervalo, `
        ssql += `   tabmanutprev_item.dataagend, `
        ssql += `   tabmanutprev_item.realizado, `
        ssql += `   tabmanutprev_item.kmmanutreal, `
        ssql += `   tabmanutprev_item.datamanutreal, `
        ssql += `   tabmanutprev_item.nomanut, `
        ssql += `   tabmanutprev_item.datareg, `
        ssql += `   tabmanutprev_item.nomanut_pro, `
        ssql += `   tabmanutprev_item.itemmanut, `
        ssql += `   tabmanutprev_item.nopro, `
        ssql += `   tabmanutprev_item.dataalt, `
        ssql += `   tabmanutprev_item.notipmanut, `
        ssql += `   tabmanutprev_item.app_situacao, `
        ssql += `   tabmanutprev_item.app_sync, `
        ssql += `   tabmanutprev_item.dataenvioapp, `
        ssql += `   tabmanutprev_item.datasincapp, `
        ssql += `   tabmanutprev_item.protocolo, `
        ssql += `   tabmanutprev_item.imagem, `
        ssql += `   tabmanutprev_item.motivocancelado, `
        ssql += `   tabmanutprev_item.nointegrador, `
        ssql += `   tabmanutprev_item.cancelado `
        ssql += ` ) `

        ssql += ` VALUES `

        ssql += ` ( `
        ssql += `   ${nomanutprev}, `
        ssql += `   ${notipmanutprev}, `
        ssql += `   (SELECT COALESCE(MAX(T1.item),0)+1 FROM tabmanutprev_item T1 WHERE T1.nomanutprev = ${nomanutprev}), `
        ssql += `   '${usuario}', `
        ssql += `   ${kmant}, `
        ssql += `   ${intervalo}, `
        ssql += `   null, `
        ssql += `   null, `
        ssql += `   null, `
        ssql += `   null, `
        ssql += `   null, `
        ssql += `   '${dataAtual}', `
        ssql += `   null, `
        ssql += `   null, `
        ssql += `   null, `
        ssql += `   '${dataAtual}', `
        ssql += `   ${notipmanut}, `
        ssql += `   null, `
        ssql += `   '${app_sync}', `

        app_sync === 'T' ? (ssql += ` '${dataAtual}', `) : (ssql += `   null, `)
        app_sync === 'T' ? (ssql += ` '${dataAtual}', `) : (ssql += `   null, `)

        ssql += `   null, `
        ssql += `   null, `
        ssql += `   null, `
        ssql += `   null, `
        ssql += `   null `
        ssql += ` )  `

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
                console.log(err)
                return res.status(500).json(err)
            } else {
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { inserirManutPrevItem }
