import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function listarTarefas(req, res) {
    const { noseparador } = req.params
    try {
        let ssql = ` select `
        ssql += ` TABOS_MOV.noosmov, `
        ssql += ` TABOS_MOV.data, `
        ssql += ` TABOS_MOV.appwms, `
        ssql += ` TABOS_MOV.noseparador, `
        ssql += ` tabos_mov.datainiciotarefa, `
        ssql += ` tabos_mov.dataterminotarefa, `
        ssql += ` tabos_mov.datachegadaveiculo, `
        ssql += ` tabos_mov.datasaidaveiculo, `
        ssql += ` tabos_mov.vol, `
        ssql += ` TABCLI.NOMCLI,  `
        ssql += ` TABOPOS.NOMOPOS, `
        ssql += ` TABOPOS.TIPO, `
        // ssql += ` TABOPOS.TIPO TIPOOPOS, `;
        ssql += ` TABOS_MOV.refcli, `
        ssql += ` TABOS_MOV.pedido, `
        ssql += ` TABOS_MOV.nonf, `
        ssql += ` TABOS.NOOS, `

        ssql += ` (select p_statuswms.nomstatus from p_statuswms(TABOS_MOV.NOOSMOV))NOMSTATUS, `

        ssql += ` (select p_statuswms.bloqueado from p_statuswms(TABOS_MOV.NOOSMOV))BLOQUEADO, `
        ssql += ` (SELECT verificaseparacao.status from verificaseparacao(TABOS_MOV.noosmov))STATUSSEPARACAO, `
        ssql += ` (select tarefa_separar.separar from tarefa_separar(TABOS_MOV.NOOSMOV))SEPARAR, `

        ssql += ` TABOS.NONOT `

        ssql += ` from TABOS_MOV `
        ssql += ` inner join TABCLI on TABCLI.NOCLI = TABOS_MOV.NOCLI `
        ssql += ` inner join TABOPOS on TABOPOS.NOOPOS = TABOS_MOV.NOOPOS `
        ssql += ` inner join TABEMP on TABEMP.NOEMP = TABOS_MOV.NOEMP `
        ssql += ` left outer join TABOS on TABOS.noosmov = tabos_mov.noosmov `
        ssql += ` where TABOS_MOV.NOOSMOV > 0 `

        noseparador
            ? (ssql += ` AND tabos_mov.noseparador = ${noseparador} `)
            : (ssql += ``)
        ssql += ` AND tabos_mov.appwms = 'T' `
        ssql += ` AND tabos_mov.status <> 'OG' `

        ssql += ` order by tabos_mov.noosmov `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                res.status(500).json(err)
            } else {
                const fieldsToClean = ['nomcli', 'refcli']
                const cleanedResult = cleanResultFields(result, fieldsToClean)
                res.status(200).json(cleanedResult)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { listarTarefas }
