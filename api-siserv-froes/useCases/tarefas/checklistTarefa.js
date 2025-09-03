import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function checklistTarefa(req, res) {
    const { noosmov } = req.body

    if (!noosmov) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um NOOSMOV' })
    }

    try {
        let ssql = ` select `
        ssql += ` tabos_mov_checklist.nochecklistwms, `
        ssql += ` CAST(tabchecklist_wms.nomchecklistwms AS varchar(50) character SET WIN1252)nomchecklistwms, `
        ssql += ` tabos_mov_checklist.sequencia `
        ssql += ` from tabos_mov_checklist `
        ssql += ` left outer join tabchecklist_wms on tabos_mov_checklist.nochecklistwms = tabchecklist_wms.nochecklistwms `
        ssql += ` where tabos_mov_checklist.noosmov = ? `
        ssql += ' order by tabos_mov_checklist.sequencia asc '

        executeQuery(ssql, [noosmov], function (err, result) {
            if (err) {
                res.status(500).json(err)
            } else {
                const fieldsToClean = ['nomchecklistwms']
                const cleanedResult = cleanResultFields(result, fieldsToClean)
                res.status(200).json(cleanedResult)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { checklistTarefa }
