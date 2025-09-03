import { executeQuery } from '../../config/database.js'

async function utilizarSerialSeparacao(req, res) {
    const { noserial, utilizado } = req.body

    if (!noserial) {
        res.status(400).json({
            error: true,
            message: 'Precisa informar um NOSERIAL.',
        })
    }

    if (!utilizado) {
        res.status(400).json({
            error: true,
            message: 'Precisa informar o campo UTILIZADO.',
        })
    }

    try {
        let ssql = ` UPDATE `
        ssql += ` TABSERIAL SET `
        ssql += ` TABSERIAL.utilizado = '${utilizado}' `
        ssql += ` WHERE TABSERIAL.noserial = '${noserial}' `
        ssql += ` RETURNING  `
        ssql += ` TABSERIAL.noserial, `
        ssql += ` TABSERIAL.utilizado `

        executeQuery(ssql, [], function (err, result) {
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

export { utilizarSerialSeparacao }
