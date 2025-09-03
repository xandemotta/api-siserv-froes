import { executeQuery } from '../../config/database.js'

async function pedidosNaoFaturados(req, res) {
    try {
        let ssql = ` SELECT `
        ssql += ` nfaemp, `
        ssql += ` COUNT(*) as fat_pendente `
        ssql += ` FROM receber_pendente `
        ssql += ` WHERE DATEDIFF(DAY, receber_pendente.dataemi, CURRENT_TIMESTAMP) > 1 `
        ssql += ` GROUP BY receber_pendente.nfaemp `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                console.log(err, ssql)
                res.status(500).json(err)
            } else {
                res.status(200).json(result)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { pedidosNaoFaturados }
