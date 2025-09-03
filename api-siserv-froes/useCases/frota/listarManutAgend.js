import { executeQuery } from '../../config/database.js'
import { dateFirebird } from '../../utils/formatDate.js'

async function listarManutAgend(req, res) {
    const { data_ini, data_fin } = req.body
    const no_data_ini = data_ini === undefined || data_ini === null
    const no_data_fin = data_fin === undefined || data_fin === null
    try {
        let ssql = ` SELECT `

        ssql += ` tabmanut_agend.nomanutagend, `
        ssql += ` tabmanut_agend.datareg, `
        ssql += ` tabmanut_agend.dataalt, `
        ssql += ` tabmanut_agend.usuario, `
        ssql += ` tabmanut_agend.placa, `
        ssql += ` tabmanut_agend.dataagenda, `
        ssql += ` tabmanut_agend.nocli, `
        ssql += ` tabmanut_agend.tipomanut, `
        ssql += ` tabmanut_agend.concluido, `
        ssql += ` tabmanut_agend.cancelado, `
        ssql += ` tabmanut_agend.nosolicmanut, `
        ssql += ` tabmanut_agend.dataprevconclusao, `
        ssql += ` tabmanut_agend.motivocanc, `
        ssql += ` tabmanut_agend.usuariocanc `

        ssql += ` from tabmanut_agend  `

        if (data_ini && !no_data_ini && data_fin && !no_data_fin) {
            ssql += ` WHERE tabmanut_agend.datareg BETWEEN '${data_ini}' AND '${data_fin}' `
        }

        if (data_ini && !no_data_ini && no_data_fin) {
            ssql += ` WHERE tabmanut_agend.datareg >= '${data_ini}' `
        }

        if (data_fin && !no_data_fin && no_data_ini) {
            ssql += ` WHERE tabmanut_agend.datareg <= '${data_fin}' `
        }

        ssql += ` ORDER BY tabmanut_agend.datareg `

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

export { listarManutAgend }
