import { executeQuery } from '../../config/database.js'
import { dateAndTime, dateFirebird } from '../../utils/formatDate.js'

async function inserirManutPrev(req, res) {
    try {
        const { placa, usuario } = req.body

        let ssql = ` INSERT INTO `
        ssql += ` tabmanutprev `

        ssql += ` ( `
        ssql += `  tabmanutprev.nomanutprev, `
        ssql += `  tabmanutprev.placa, `
        ssql += `  tabmanutprev.usuario `
        ssql += ` ) `

        ssql += ` VALUES `

        ssql += ` ( `
        ssql += `  (SELECT COALESCE(MAX(T1.nomanutprev),0)+1 FROM tabmanutprev T1), `
        ssql += `  '${placa}', `
        ssql += `  '${usuario}' `
        ssql += ` ) `
        ssql += ` RETURNING `
        ssql += `  tabmanutprev.nomanutprev, `
        ssql += `  tabmanutprev.placa, `
        ssql += `  tabmanutprev.usuario `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                return res.status(500).json(err)
            } else {
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { inserirManutPrev }
