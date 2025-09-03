import { executeQuery } from '../../config/database.js'

async function concluirConferencia(req, res) {
    const {
        noosmovtransp,
        noosmov,
        confvolume_datahora,
        confvolume_noseparador,
    } = req.body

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
        let ssql = ` UPDATE TABOS_MOV SET  `
        confvolume_datahora
            ? (ssql += ` TABOS_MOV.confvolume_datahora = '${confvolume_datahora}', `)
            : (ssql += ` TABOS_MOV.confvolume_datahora = NULL, `)
        confvolume_noseparador
            ? (ssql += ` TABOS_MOV.confvolume_noseparador = ${confvolume_noseparador} `)
            : (ssql += ` TABOS_MOV.confvolume_noseparador = NULL `)
        ssql += ` WHERE TABOS_MOV.noosmov = ${noosmov} `
        ssql += ` AND TABOS_MOV.noosmovtransp = ${noosmovtransp} `
        ssql += ` RETURNING `
        ssql += ` TABOS_MOV.noosmov, `
        ssql += ` TABOS_MOV.noosmovtransp, `
        ssql += ` TABOS_MOV.confvolume_datahora, `
        ssql += ` TABOS_MOV.confvolume_noseparador `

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

export { concluirConferencia }
