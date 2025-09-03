import { executeQuery } from '../../config/database.js'
import { dateAndTime, dateFirebird } from '../../utils/formatDate.js'

async function inserirManut(req, res) {
    try {
        const {
            dataini,
            placa,
            km,
            solicitante,
            descr_probl,
            descr_exec,
            causa_manut,
            datafin,
            resp_manut,
            nocli,
            totalpecas,
            totalmo,
            totalgeral,
            usuario,
            noemp,
            nonf,
            dataserv,
            placacavvinc,
            nomot,
            imagem,
            nopg,
            noparc,
            datavcto_prev,
            isentarpgto,
            notipmanut,
            situacao,
            noop,
            req_estoque,
            chavenfe,
            totaldesc,
            xml,
            nonf_mo,
            noordcompra,
            noordserv,
            gen_docs,
            obs,
            nomanutagend,
        } = req.body

        let data = new Date()
        let dataAtual = await dateFirebird(data)

        let ssql = ` INSERT INTO `

        ssql += ` tabmanut `

        ssql += ` ( `
        ssql += `  tabmanut.nomanut, `
        ssql += `  tabmanut.data, `
        ssql += `  tabmanut.dataini, `
        ssql += `  tabmanut.placa, `
        ssql += `  tabmanut.km, `
        ssql += `  tabmanut.solicitante, `
        ssql += `  tabmanut.descr_probl, `
        ssql += `  tabmanut.descr_exec, `
        ssql += `  tabmanut.causa_manut, `
        ssql += `  tabmanut.datafin, `
        ssql += `  tabmanut.resp_manut, `
        ssql += `  tabmanut.nocli, `
        ssql += `  tabmanut.totalpecas, `
        ssql += `  tabmanut.totalmo, `
        ssql += `  tabmanut.totalgeral, `
        ssql += `  tabmanut.usuario, `
        ssql += `  tabmanut.noemp, `
        ssql += `  tabmanut.nonf, `
        ssql += `  tabmanut.dataserv, `
        ssql += `  tabmanut.placacavvinc, `
        ssql += `  tabmanut.nomot, `
        ssql += `  tabmanut.imagem, `
        ssql += `  tabmanut.nopg, `
        ssql += `  tabmanut.noparc, `
        ssql += `  tabmanut.datavcto_prev, `
        ssql += `  tabmanut.isentarpgto, `
        ssql += `  tabmanut.notipmanut, `
        ssql += `  tabmanut.situacao, `
        ssql += `  tabmanut.noop, `
        ssql += `  tabmanut.req_estoque, `
        ssql += `  tabmanut.chavenfe, `
        ssql += `  tabmanut.totaldesc, `
        ssql += `  tabmanut.xml, `
        ssql += `  tabmanut.nonf_mo, `
        ssql += `  tabmanut.noordcompra, `
        ssql += `  tabmanut.noordserv, `
        ssql += `  tabmanut.gen_docs, `
        ssql += `  tabmanut.obs, `
        ssql += `  tabmanut.nomanutagend, `
        ssql += ` ) `

        ssql += ` VALUES `

        ssql += ` ( `
        ssql += `  (SELECT COALESCE(MAX(T1.nomanut),0)+1 FROM tabmanut T1), `

        ssql += `  '${dataAtual}', `

        dataini ? (ssql += `  '${dataini}', `) : ''
        placa ? (ssql += `  '${placa}', `) : ''
        km ? (ssql += `  ${km}, `) : ''
        solicitante ? (ssql += `  '${solicitante}', `) : ''
        descr_probl ? (ssql += `  '${descr_probl}', `) : ''
        descr_exec ? (ssql += `  '${descr_exec}', `) : ''
        causa_manut ? (ssql += `  '${causa_manut}', `) : ''
        datafin ? (ssql += `  '${datafin}', `) : ''
        resp_manut ? (ssql += `  '${resp_manut}', `) : ''

        // ssql += `  ${nocli}, `

        totalpecas ? (ssql += `  ${totalpecas}, `) : ''
        totalmo ? (ssql += `  ${totalmo}, `) : ''
        totalgeral ? (ssql += `  ${totalgeral}, `) : ''
        usuario ? (ssql += `  '${usuario}', `) : ''

        ssql += `  ${noemp}, `
        nonf ? (ssql += `  '${nonf}', `) : ''

        // ssql += `  '${dataserv}', `

        placacavvinc ? (ssql += `  '${placacavvinc}', `) : ''

        nomot ? (ssql += `  ${nomot}, `) : ''
        imagem ? (ssql += `  '${imagem}', `) : ''
        nopg ? (ssql += `  ${nopg}, `) : ''
        noparc ? (ssql += `  ${noparc}, `) : ''
        datavcto_prev ? (ssql += `  '${datavcto_prev}', `) : ''
        isentarpgto ? (ssql += `  '${isentarpgto}', `) : ''
        notipmanut ? (ssql += `  ${notipmanut}, `) : ''
        situacao ? (ssql += `  '${situacao}', `) : ''
        noop ? (ssql += `  ${noop}, `) : ''
        req_estoque ? (ssql += `  '${req_estoque}', `) : ''
        chavenfe ? (ssql += `  '${chavenfe}', `) : ''
        totaldesc ? (ssql += `  ${totaldesc}, `) : ''
        xml ? (ssql += `  '${xml}', `) : ''
        nonf_mo ? (ssql += `  '${nonf_mo}', `) : ''
        noordcompra ? (ssql += `  ${noordcompra}, `) : ''
        noordserv ? (ssql += `  ${noordserv}, `) : ''
        gen_docs ? (ssql += `  ${gen_docs}, `) : ''
        obs ? (ssql += `  '${obs}', `) : ''
        nomanutagend ? (ssql += `  ${nomanutagend}, `) : ''

        ssql += ` ) `

        ssql += ` returning `

        ssql += `  tabmanut.nomanut, `
        ssql += `  tabmanut.data, `
        ssql += `  tabmanut.dataini, `
        ssql += `  tabmanut.placa, `
        ssql += `  tabmanut.km, `
        ssql += `  tabmanut.solicitante, `
        ssql += `  tabmanut.descr_probl, `
        ssql += `  tabmanut.descr_exec, `
        ssql += `  tabmanut.causa_manut, `
        ssql += `  tabmanut.datafin, `
        ssql += `  tabmanut.resp_manut, `
        ssql += `  tabmanut.nocli, `
        ssql += `  tabmanut.totalpecas, `
        ssql += `  tabmanut.totalmo, `
        ssql += `  tabmanut.totalgeral, `
        ssql += `  tabmanut.usuario, `
        ssql += `  tabmanut.noemp, `
        ssql += `  tabmanut.nonf, `
        ssql += `  tabmanut.dataserv, `
        ssql += `  tabmanut.placacavvinc, `
        ssql += `  tabmanut.nomot, `
        ssql += `  tabmanut.imagem, `
        ssql += `  tabmanut.nopg, `
        ssql += `  tabmanut.noparc, `
        ssql += `  tabmanut.datavcto_prev, `
        ssql += `  tabmanut.isentarpgto, `
        ssql += `  tabmanut.notipmanut, `
        ssql += `  tabmanut.situacao, `
        ssql += `  tabmanut.noop, `
        ssql += `  tabmanut.req_estoque, `
        ssql += `  tabmanut.chavenfe, `
        ssql += `  tabmanut.totaldesc, `
        ssql += `  tabmanut.xml, `
        ssql += `  tabmanut.nonf_mo, `
        ssql += `  tabmanut.noordcompra, `
        ssql += `  tabmanut.noordserv, `
        ssql += `  tabmanut.gen_docs, `
        ssql += `  tabmanut.obs, `
        ssql += `  tabmanut.nomanutagend, `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                return res.status(500).json(err)
            } else {
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { inserirManut }
