import { executeQuery, executeQueryPromise } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function listaTarefaChecklist(req, res) {
    const { noseparador } = req.query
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

        ssql += ` left outer join TABOPOS on TABOPOS.NOOPOS = TABOS_MOV.NOOPOS `
        ssql += ` left outer join TABOS on TABOS.noosmov = tabos_mov.noosmov `
        ssql += ` inner join TABCLI on TABCLI.NOCLI = TABOS_MOV.NOCLI `
        ssql += ` inner join TABEMP on TABEMP.NOEMP = TABOS_MOV.NOEMP `
        ssql += ` inner join torre_wms_tarefas(null) on tabos_mov.noosmov = torre_wms_tarefas.id `

        ssql += ` where TABOS_MOV.NOOSMOV > 0 `
        ssql += ` and torre_wms_tarefas.tipotarefa = 1 `
        ssql += ` AND tabos_mov.status <> 'OG' `

        ssql += ` order by tabos_mov.noosmov DESC `

        console.log(ssql)

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                console.log(err)
                res.status(500).json(err)
            } else {
                const fieldsToClean = ['nomcli', 'refcli']
                const cleanedResult = cleanResultFields(result, fieldsToClean)

                const resultFiltered = cleanedResult.filter(
                    (item) =>
                        item.noseparador == null ||
                        item.noseparador == noseparador
                )
                res.status(200).json(resultFiltered)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { listaTarefaChecklist }
