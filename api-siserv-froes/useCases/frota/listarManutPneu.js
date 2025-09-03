import { executeQuery } from '../../config/database.js'
import { dateAndTime, dateFirebird } from '../../utils/formatDate.js'

async function listarManutPneu(req, res) {
    try {
        const { placa, cpfmot } = req.body

        let data = new Date()
        let dataAtual = await dateFirebird(data)

        let ssql = ` SELECT `
        ssql += ` tabmanut_pneu.nomanutpneu, `
        ssql += ` tabmanut_pneu.dataalt, `
        ssql += ` tabmanut_pneu.datareg, `
        ssql += ` tabmanut_pneu.usuario, `
        ssql += ` tabmanut_pneu.nopneu, `
        ssql += ` tabmanut_pneu.placa, `
        ssql += ` tabmanut_pneu.km, `
        ssql += ` tabmanut_pneu.cpfmot, `
        ssql += ` tabmanut_pneu.app_situacao `

        ssql += ` FROM `

        ssql += ` tabmanut_pneu `

        ssql += ` WHERE tabmanut_pneu.nomanutpneu > 0 `

        placa && placa.length > 0
            ? (ssql += ` AND tabmanut_pneu.placa = '${placa}' `)
            : (ssql += ` `)
        cpfmot && cpfmot.length > 0
            ? (ssql += ` AND tabmanut_pneu.cpfmot = '${cpfmot}' `)
            : (ssql += ` `)

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                console.log({ err, ssql })
                res.status(500).json(err)
            } else {
                res.status(200).json(result)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { listarManutPneu }
