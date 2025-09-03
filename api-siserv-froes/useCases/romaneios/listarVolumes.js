import { executeQuery } from '../../config/database.js'

async function listarVolumes(req, res) {
    const { noosmovtransp, noosmov } = req.body

    if (!noosmovtransp) {
        return res.status(400).send({
            message: 'Precisa informar o campo NOOSMOVTRANSP.',
        })
    }

    if (!noosmov) {
        return res.status(400).send({
            message: 'Precisa informar o campo NOOSMOV.',
        })
    }

    try {
        let ssql = ` SELECT  `
        ssql += ` TABVOLUME.noserialvolume, `
        ssql += ` TABVOLUME.noosmovtransp, `
        ssql += ` TABVOLUME.noosmov, `
        ssql += ` TABVOLUME.datareg, `
        ssql += ` TABVOLUME.dataalt, `
        ssql += ` TABVOLUME.usuario, `
        ssql += ` TABVOLUME.conf_datahora, `
        ssql += ` TABVOLUME.conf_noseparador `
        ssql += ` FROM `
        ssql += ` TABVOLUME `
        ssql += ` WHERE TABVOLUME.noosmov = ${noosmov} `
        ssql += ` AND TABVOLUME.noosmovtransp = ${noosmovtransp} `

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

export { listarVolumes }
