import { executeQuery } from '../../config/database.js'

async function paramCliente(req, res) {
    const { nocli } = req.query

    if (!nocli) {
        return res
            .status(400)
            .json({ message: 'Precisa ser informado o NOCLI' })
    }

    try {
        let ssql = ` select * `
        ssql += ` from tabcli_param_wms `
        ssql += ` inner join tabcli_param on tabcli_param.nocliparam = tabcli_param_wms.nocliparam `
        ssql += ` where tabcli_param.nocli = ${nocli} `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                res.status(500).json(err)
            } else {
                res.status(200).json(result[0])
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { paramCliente }
