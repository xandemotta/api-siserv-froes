import { executeQuery } from '../../config/database.js'
import { dateFirebird } from '../../utils/formatDate.js'

async function listarManut(req, res) {
    const { data_ini, data_fin } = req.body
    const no_data_ini = data_ini === undefined || data_ini === null
    const no_data_fin = data_fin === undefined || data_fin === null
    try {
        let ssql = ` SELECT `

        ssql += ` tabmanut.nomanut, `
        ssql += ` tabmanut.data, `
        ssql += ` tabmanut.dataini, `
        ssql += ` tabmanut.placa, `
        ssql += ` tabmanut.km, `
        ssql += ` tabmanut.solicitante, `
        ssql += ` tabmanut.descr_probl, `
        ssql += ` tabmanut.descr_exec, `
        ssql += ` tabmanut.causa_manut, `
        ssql += ` tabmanut.datafin, `
        ssql += ` tabmanut.resp_manut, `
        ssql += ` tabmanut.nocli, `
        ssql += ` tabmanut.totalpecas, `
        ssql += ` tabmanut.totalmo, `
        ssql += ` tabmanut.totalgeral, `
        ssql += ` tabmanut.usuario, `
        ssql += ` tabmanut.noemp, `
        ssql += ` tabmanut.nonf, `
        ssql += ` tabmanut.dataserv, `
        ssql += ` tabmanut.placacavvinc, `
        ssql += ` tabmanut.nomot, `
        ssql += ` tabmanut.imagem, `
        ssql += ` tabmanut.nopg, `
        ssql += ` tabmanut.noparc, `
        ssql += ` tabmanut.datavcto_prev, `
        ssql += ` tabmanut.isentarpgto, `
        ssql += ` tabmanut.notipmanut, `
        ssql += ` tabmanut.situacao, `
        ssql += ` tabmanut.noop, `
        ssql += ` tabmanut.req_estoque, `
        ssql += ` tabmanut.chavenfe, `
        ssql += ` tabmanut.totaldesc, `
        ssql += ` tabmanut.xml, `
        ssql += ` tabmanut.nonf_mo, `
        ssql += ` tabmanut.noordcompra, `
        ssql += ` tabmanut.noordserv, `
        ssql += ` tabmanut.gen_docs, `
        ssql += ` tabmanut.obs, `
        ssql += ` tabmanut.nomanutagend `

        ssql += ` from tabmanut `

        if (data_ini && !no_data_ini && data_fin && !no_data_fin) {
            ssql += ` WHERE tabmanut.data BETWEEN '${data_ini}' AND '${data_fin}' `
        }

        if (data_ini && !no_data_ini && no_data_fin) {
            ssql += ` WHERE tabmanut.data >= '${data_ini}' `
        }

        if (data_fin && !no_data_fin && no_data_ini) {
            ssql += ` WHERE tabmanut.data <= '${data_fin}' `
        }

        ssql += ` ORDER BY tabmanut.data `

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

export { listarManut }
