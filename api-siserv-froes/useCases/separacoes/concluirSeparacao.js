import { executeQuery } from '../../config/database.js'

async function concluirSeparacao(req, res) {
    const { nosepara } = req.body

    if (!nosepara) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um NOSEPARA' })
    }

    try {
        let ssql = ' update tabsepara set '
        ssql += " tabsepara.concluido = 'T', "
        ssql += " tabsepara.appwms = 'F' "
        ssql += ' where tabsepara.nosepara = ? '
        ssql += ' RETURNING nosepara '

        executeQuery(ssql, [nosepara], function (err, result) {
            if (err) {
                console.log(ssql)
                res.status(500).json(err)
            } else {
                res.status(200).json(result)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { concluirSeparacao }
