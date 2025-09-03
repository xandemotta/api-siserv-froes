import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function romaneioTarefa(req, res) {
    const { noosmovtransp } = req.body

    if (!noosmovtransp) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um NOOSMOVTRANSP' })
    }

    try {
        let ssql = ' select '
        ssql += ' TABOS_MOV.NOOSMOV, '
        ssql += ' TABOS_MOV.noseparador, '
        ssql += ' TABOS_MOV.status, '
        ssql += ' TABOS_MOV.data, '
        ssql += ' TABOS_MOV.lote, '
        ssql += ' TABOS_MOV.pedido, '
        ssql += ' TABOS_MOV.numarm, '
        ssql += ' TABOS_MOV.refcli, '
        ssql += ' TABOS_MOV.vol, '
        ssql += ' TABOS_MOV.confvolume_datahora, '
        ssql += ' TABOS_MOV.confvolume_noseparador, '
        ssql += ' CLI.nomcli, '
        ssql += ' TRANSP.nomcli AS nomtransp, '

        // ssql += ` (case when `
        // ssql += ` (select count(1) `
        // ssql += ` from TABVOLUME `
        // ssql += ` where TABVOLUME.NOOSMOV = TABOS_MOV.NOOSMOV `
        // ssql += ` and TABVOLUME.CONF_DATAHORA is null) = 0 `
        // ssql += ` then 'T' else 'F' `
        // ssql += ` end) as concluido, `

        ssql += ' TABOS_MOV.nonf '
        ssql += ' from TABOS_MOV '
        ssql += ' inner join TABCLI CLI on CLI.nocli = TABOS_MOV.nocli '
        ssql +=
            ' inner join TABOS_MOV_TRANSP on TABOS_MOV_TRANSP.noosmovtransp = TABOS_MOV.noosmovtransp '
        ssql +=
            ' left outer join TABCLI TRANSP on TRANSP.nocli = TABOS_MOV_TRANSP.notransp '
        ssql += ' where TABOS_MOV.NOOSMOVTRANSP = ? '

        executeQuery(ssql, [noosmovtransp], function (err, result) {
            if (err) {
                console.log(ssql, err.toString())
                res.status(500).json(err)
            } else {
                console.log(ssql)
                const fieldsToClean = [
                    'nomcli',
                    'pedido',
                    'numarm',
                    'refcli',
                    'concluido',
                ]
                const cleanedResult = cleanResultFields(result, fieldsToClean)
                res.status(200).json(cleanedResult)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { romaneioTarefa }
