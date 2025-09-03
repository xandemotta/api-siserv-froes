import { executeQuery } from '../../config/database.js'

async function atualizarRomaneio(req, res) {
    const { noosmovtransp, status, appwms } = req.body

    if (!noosmovtransp) {
        return res.status(400).send({
            message: 'Precisa informar o campo NOOSMOVTRANSP.',
        })
    }

    if (!status) {
        return res.status(400).send({
            message: 'Precisa informar o campo STATUS.',
        })
    }

    if (!appwms) {
        return res.status(400).send({
            message: 'Precisa informar o campo APPWMS.',
        })
    }

    try {
        let ssql = ` UPDATE TABOS_MOV_TRANSP SET  `
        ssql += ` TABOS_MOV_TRANSP.status = ${status}, `
        ssql += ` TABOS_MOV_TRANSP.appwms = '${appwms}' `
        ssql += ` WHERE TABOS_MOV_TRANSP.noosmovtransp = ${noosmovtransp} `
        ssql += ` RETURNING `
        ssql += ` TABOS_MOV_TRANSP.noosmovtransp, `
        ssql += ` TABOS_MOV_TRANSP.status, `
        ssql += ` TABOS_MOV_TRANSP.appwms `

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

export { atualizarRomaneio }
