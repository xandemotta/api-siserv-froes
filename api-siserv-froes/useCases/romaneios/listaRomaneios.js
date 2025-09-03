import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function listaRomaneios(req, res) {
    const { noseparador } = req.body
    try {
        let ssql = ' SELECT DISTINCT '
        ssql += ' TABOS_MOV_TRANSP.noosmovtransp, '
        ssql += ' TABOS_MOV_TRANSP.status, '
        ssql += ' TABOS_MOV_TRANSP.datareg, '
        ssql += ' TABOS_MOV_TRANSP.dataemissao, '
        ssql += ' TABOS_MOV_TRANSP.usuario, '
        ssql += ' TABOS_MOV_TRANSP.notransp, '
        ssql += ' TABCLI.nomcli nomtransp, '
        ssql += ' TABOS_MOV_TRANSP.placacav, '
        ssql += ' TABOS_MOV_TRANSP.placacar, '
        ssql += ' TABOS_MOV_TRANSP.nomot, '
        ssql += ' TABOS_MOV_TRANSP.obs, '
        ssql += ' TABOS_MOV_TRANSP.m_placacav, '
        ssql += ' TABOS_MOV_TRANSP.m_placacar, '
        ssql += ' TABOS_MOV_TRANSP.m_motorista, '
        ssql += ' TABOS_MOV_TRANSP.m_cpfmotorista, '
        ssql += ' TABOS_MOV_TRANSP.datacolent, '
        ssql += ' TABOS_MOV_TRANSP.noseparador, '
        ssql += ' TABOS_MOV_TRANSP.concluido, '
        ssql += ` (select cast(list(tabos_mov.nonf) as varchar(1000) character set win1252) from tabos_mov where tabos_mov.noosmovtransp = tabos_mov_transp.noosmovtransp) as list_nonf  `
        ssql += ' FROM TABOS_MOV_TRANSP '
        ssql +=
            ' INNER JOIN TABOS_MOV on TABOS_MOV.noosmovtransp = TABOS_MOV_TRANSP.noosmovtransp '
        ssql +=
            ' LEFT OUTER JOIN TABCLI ON TABCLI.nocli = TABOS_MOV_TRANSP.notransp '

        ssql += ` inner join torre_wms_tarefas(null) on tabos_mov_transp.noosmovtransp = torre_wms_tarefas.id `

        ssql += ` WHERE TABOS_MOV_TRANSP.noosmovtransp > 0 `
        ssql += ` and torre_wms_tarefas.tipotarefa = 4 `
        // ssql += ` and torre_wms_tarefas.noseparador = ${noseparador ?? null} `

        ssql += ' ORDER BY TABOS_MOV_TRANSP.noosmovtransp DESC '

        console.log(ssql)

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                res.status(500).json(err)
            } else {
                // console.log(ssql)
                const fieldsToClean = ['nomtransp', 'obs']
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

export { listaRomaneios }
