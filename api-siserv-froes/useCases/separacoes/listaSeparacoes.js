import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function listaSeparacoes(req, res) {
    const { noseparador } = req.query
    try {
        let ssql = ` select `
        ssql += ` TABSEPARA.nosepara,  `
        ssql += ` tabsepara.datareg,  `
        ssql += ` tabsepara.noseparador,  `
        ssql += ` tabsepara.concluido,  `
        ssql += ` (select cast(list(tabos_mov.nonf) as varchar(1000) character set win1252) from tabos_mov where tabos_mov.nosepara = tabsepara.nosepara) as list_nonf,  `
        ssql += ` (select first 1 transp.nomcli from tabos_mov inner join tabcli transp on transp.nocli = tabos_mov.notransp where tabos_mov.nosepara = tabsepara.nosepara)nomtransp, `
        ssql += ` TABSEPARADOR.NOMSEPARADOR `
        ssql += ` from TABSEPARA `
        ssql += ` left outer join TABSEPARADOR on TABSEPARADOR.NOSEPARADOR = TABSEPARA.NOSEPARADOR `
        // ssql += ` left outer join tabos_mov on tabos_mov.nosepara = tabsepara.nosepara `
        ssql += ` inner join torre_wms_tarefas(null) on tabsepara.nosepara = torre_wms_tarefas.id `
        ssql += ` where tabsepara.concluido <> 'T' `
        ssql += ` and tabsepara.appwms = 'T' `
        ssql += ` and torre_wms_tarefas.tipotarefa = 3 `
        ssql += ` order by TABSEPARA.NOSEPARA `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                console.log(ssql, err)
                res.status(500).json(err)
            } else {
                const fieldsToClean = ['nomtransp', 'nomseparador']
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

export { listaSeparacoes }
