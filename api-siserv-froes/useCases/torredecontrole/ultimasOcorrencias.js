import { executeQuery } from '../../config/database.js'

async function ultimasOcorrencias(req, res) {
    const { data_ini, data_fin } = req.body
    const no_data_ini = data_ini === undefined || data_ini === null
    const no_data_fin = data_fin === undefined || data_fin === null
    try {
        let ssql = ` SELECT `
        ssql += `     CASE `
        ssql += `         WHEN t.noabast IS NOT NULL THEN t.noabast `
        ssql += `         WHEN t.nomanut IS NOT NULL THEN t.nomanut `
        ssql += `         WHEN t.noengate IS NOT NULL THEN t.noengate `
        ssql += `     END as noocorren, `
        ssql += `     CAST(CASE `
        ssql += `         WHEN t.noabast IS NOT NULL THEN 'T' `
        ssql += `         ELSE 'F' `
        ssql += `     END as CHAR(1)) as abast, `
        ssql += `     CAST(CASE `
        ssql += `         WHEN t.nomanut IS NOT NULL THEN 'T' `
        ssql += `         ELSE 'F' `
        ssql += `     END as CHAR(1)) as manut, `
        ssql += `     CAST(CASE `
        ssql += `         WHEN t.noengate IS NOT NULL THEN 'T' `
        ssql += `         ELSE 'F' `
        ssql += `     END as CHAR(1)) as engate, `
        ssql += `     t.* `
        ssql += ` FROM ( `
        ssql += `     SELECT `
        ssql += `         noabast, `
        ssql += `         NULL as nomanut, `
        ssql += `         NULL as noengate, `
        ssql += `         datareg, `
        ssql += `         nf, `
        ssql += `         nocli_posto, `
        ssql += `         dataemi, `
        ssql += `         vlrtotal, `
        ssql += `         usuario, `
        ssql += `         nopg, `
        ssql += `         noparc, `
        ssql += `         km, `
        ssql += `         placacav, `
        ssql += `         nomot, `
        ssql += `         noacert, `
        ssql += `         acert_pago, `
        ssql += `         datavcto_prev, `
        ssql += `         nositveic, `
        ssql += `         ajuste, `
        ssql += `         nofre, `
        ssql += `         chavenfe, `
        ssql += `         itemterc, `
        ssql += `         noitemterc, `
        ssql += `         noemp, `
        ssql += `         nodes, `
        ssql += `         noviagem, `
        ssql += `         isentarcob, `
        ssql += `         vlrdesconto, `
        ssql += `         codigotransacao, `
        ssql += `         integrador, `
        ssql += `         noabastaut, `
        ssql += `         obs, `
        ssql += `         nointegrador, `
        ssql += `         prelancamento, `
        ssql += `         gen_docs, `
        ssql += `         noabast_princ, `
        ssql += `         compl, `
        ssql += `         cupom, `
        ssql += `         noacertterc, `
        ssql += `         dataabast, `
        ssql += `         NULL as dataini, `
        ssql += `         NULL as placa, `
        ssql += `         NULL as solicitante, `
        ssql += `         NULL as descr_probl, `
        ssql += `         NULL as descr_exec, `
        ssql += `         NULL as causa_manut, `
        ssql += `         NULL as datafin, `
        ssql += `         NULL as resp_manut, `
        ssql += `         NULL as nocli, `
        ssql += `         NULL as totalpecas, `
        ssql += `         NULL as totalmo, `
        ssql += `         NULL as totalgeral, `
        ssql += `         NULL as dataserv, `
        ssql += `         NULL as imagem, `
        ssql += `         NULL as nonf, `
        ssql += `         NULL as nonf_mo, `
        ssql += `         NULL as noop, `
        ssql += `         NULL as req_estoque, `
        ssql += `         NULL as chavenfe_manut, `
        ssql += `         NULL as totaldesc, `
        ssql += `         NULL as xml, `
        ssql += `         NULL as noordcompra, `
        ssql += `         NULL as noordserv, `
        ssql += `         NULL as situacao_manut, `
        ssql += `         NULL as nomanutagend, `
        ssql += `         NULL as dataengate, `
        ssql += `         NULL as placacar, `
        ssql += `         NULL as placacar2, `
        ssql += `         NULL as datadesengate, `
        ssql += `         NULL as kmengate, `
        ssql += `         NULL as kmdesengate, `
        ssql += `         NULL as dataalt `
        ssql += `     FROM tababast `

        ssql += `     UNION ALL `

        ssql += `     SELECT `
        ssql += `         NULL as noabast, `
        ssql += `         nomanut, `
        ssql += `         NULL as noengate, `
        ssql += `         data as datareg, `
        ssql += `         NULL as nf, `
        ssql += `         NULL as nocli_posto, `
        ssql += `         NULL as dataemi, `
        ssql += `         NULL as vlrtotal, `
        ssql += `         NULL as usuario, `
        ssql += `         NULL as nopg, `
        ssql += `         NULL as noparc, `
        ssql += `         km, `
        ssql += `         NULL as placacav, `
        ssql += `         nomot, `
        ssql += `         NULL as noacert, `
        ssql += `         NULL as acert_pago, `
        ssql += `         datavcto_prev, `
        ssql += `         NULL as nositveic, `
        ssql += `         NULL as ajuste, `
        ssql += `         NULL as nofre, `
        ssql += `         NULL as chavenfe, `
        ssql += `         NULL as itemterc, `
        ssql += `         NULL as noitemterc, `
        ssql += `         NULL as noemp, `
        ssql += `         NULL as nodes, `
        ssql += `         NULL as noviagem, `
        ssql += `         NULL as isentarcob, `
        ssql += `         NULL as vlrdesconto, `
        ssql += `         NULL as codigotransacao, `
        ssql += `         NULL as integrador, `
        ssql += `         NULL as noabastaut, `
        ssql += `         NULL as obs, `
        ssql += `         NULL as nointegrador, `
        ssql += `         NULL as prelancamento, `
        ssql += `         NULL as gen_docs, `
        ssql += `         NULL as noabast_princ, `
        ssql += `         NULL as compl, `
        ssql += `         NULL as cupom, `
        ssql += `         NULL as noacertterc, `
        ssql += `         NULL as dataabast, `
        ssql += `         dataini, `
        ssql += `         placa, `
        ssql += `         solicitante, `
        ssql += `         descr_probl, `
        ssql += `         descr_exec, `
        ssql += `         causa_manut, `
        ssql += `         datafin, `
        ssql += `         resp_manut, `
        ssql += `         nocli, `
        ssql += `         totalpecas, `
        ssql += `         totalmo, `
        ssql += `         totalgeral, `
        ssql += `         dataserv, `
        ssql += `         imagem, `
        ssql += `         nonf, `
        ssql += `         nonf_mo, `
        ssql += `         noop, `
        ssql += `         req_estoque, `
        ssql += `         chavenfe as chavenfe_manut, `
        ssql += `         totaldesc, `
        ssql += `         xml, `
        ssql += `         noordcompra, `
        ssql += `         noordserv, `
        ssql += `         situacao as situacao_manut, `
        ssql += `         nomanutagend, `
        ssql += `         NULL as dataengate, `
        ssql += `         NULL as placacar, `
        ssql += `         NULL as placacar2, `
        ssql += `         NULL as datadesengate, `
        ssql += `         NULL as kmengate, `
        ssql += `         NULL as kmdesengate, `
        ssql += `         NULL as dataalt `
        ssql += `     FROM tabmanut `

        ssql += `     UNION ALL `

        ssql += `     SELECT `
        ssql += `         NULL as noabast, `
        ssql += `         NULL as nomanut, `
        ssql += `         noengate, `
        ssql += `         datareg, `
        ssql += `         NULL as nf, `
        ssql += `         NULL as nocli_posto, `
        ssql += `         NULL as dataemi, `
        ssql += `         NULL as vlrtotal, `
        ssql += `         usuario, `
        ssql += `         NULL as nopg, `
        ssql += `         NULL as noparc, `
        ssql += `         NULL as km, `
        ssql += `         placacav, `
        ssql += `         nomot, `
        ssql += `         NULL as noacert, `
        ssql += `         NULL as acert_pago, `
        ssql += `         NULL as datavcto_prev, `
        ssql += `         NULL as nositveic, `
        ssql += `         NULL as ajuste, `
        ssql += `         NULL as nofre, `
        ssql += `         NULL as chavenfe, `
        ssql += `         NULL as itemterc, `
        ssql += `         NULL as noitemterc, `
        ssql += `         NULL as noemp, `
        ssql += `         NULL as nodes, `
        ssql += `         NULL as noviagem, `
        ssql += `         NULL as isentarcob, `
        ssql += `         NULL as vlrdesconto, `
        ssql += `         NULL as codigotransacao, `
        ssql += `         NULL as integrador, `
        ssql += `         NULL as noabastaut, `
        ssql += `         NULL as obs, `
        ssql += `         NULL as nointegrador, `
        ssql += `         NULL as prelancamento, `
        ssql += `         NULL as gen_docs, `
        ssql += `         NULL as noabast_princ, `
        ssql += `         NULL as compl, `
        ssql += `         NULL as cupom, `
        ssql += `         NULL as noacertterc, `
        ssql += `         NULL as dataabast, `
        ssql += `         NULL as dataini, `
        ssql += `         NULL as placa, `
        ssql += `         NULL as solicitante, `
        ssql += `         NULL as descr_probl, `
        ssql += `         NULL as descr_exec, `
        ssql += `         NULL as causa_manut, `
        ssql += `         NULL as datafin, `
        ssql += `         NULL as resp_manut, `
        ssql += `         NULL as nocli, `
        ssql += `         NULL as totalpecas, `
        ssql += `         NULL as totalmo, `
        ssql += `         NULL as totalgeral, `
        ssql += `         NULL as dataserv, `
        ssql += `         NULL as imagem, `
        ssql += `         NULL as nonf, `
        ssql += `         NULL as nonf_mo, `
        ssql += `         NULL as noop, `
        ssql += `         NULL as req_estoque, `
        ssql += `         NULL as chavenfe_manut, `
        ssql += `         NULL as totaldesc, `
        ssql += `         NULL as xml, `
        ssql += `         NULL as noordcompra, `
        ssql += `         NULL as noordserv, `
        ssql += `         NULL as situacao_manut, `
        ssql += `         NULL as nomanutagend, `
        ssql += `         dataengate, `
        ssql += `         placacar, `
        ssql += `         placacar2, `
        ssql += `         datadesengate, `
        ssql += `         kmengate, `
        ssql += `         kmdesengate, `
        ssql += `         dataalt `
        ssql += `     FROM tabengate `
        ssql += ` ) t `

        if (data_ini && !no_data_ini && data_fin && !no_data_fin) {
            ssql += ` WHERE t.datareg BETWEEN '${data_ini}' AND '${data_fin}' `
        }

        if (data_ini && !no_data_ini && no_data_fin) {
            ssql += ` WHERE t.datareg >= '${data_ini}' `
        }

        if (data_fin && !no_data_fin && no_data_ini) {
            ssql += ` WHERE t.datareg <= '${data_fin}' `
        }

        ssql += ` ORDER BY t.datareg `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                console.log(err)
                res.status(500).json(err)
            } else {
                res.status(200).json(result)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { ultimasOcorrencias }
