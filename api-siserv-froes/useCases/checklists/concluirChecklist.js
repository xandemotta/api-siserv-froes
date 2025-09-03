import { executeQuery } from '../../config/database.js'

async function concluirChecklist(req, res) {
    const { noosmov } = req.body

    if (!noosmov) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um NOOSMOV' })
    }

    try {
        let ssql = `update tabos_mov `
        ssql += ` set tabos_mov.appwms = 'F' `
        ssql += ` where tabos_mov.noosmov = ? `
        ssql += ` RETURNING noosmov`

        executeQuery(ssql, [noosmov], function (err, result) {
            if (err) {
                res.status(500).json(err)
            } else {
                res.status(200).json(result)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { concluirChecklist }
