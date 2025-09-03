import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function consultarSeparacao(req, res) {
    const { nosepara } = req.body

    if (!nosepara) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um NOSEPARA' })
    }

    try {
        let ssql = ` select distinct `
        ssql += ` TABSEPARA_MOV.NOSEPARA,  `
        ssql += ` TABSEPARA_MOV.GEN_NOSEPARAMOV, `
        ssql += ` TABSEPARA_MOV.NOOSMOV,  `
        ssql += ` TABOS_MOV_WMS.NOOS, `
        ssql += ` TABOS_MOV_WMS.ITEMWMS,  `
        ssql += ` TABSEPARA_MOV.ITEMNOOSMOV,  `
        ssql += ` TABSEPARA_MOV.NOPRO, `
        ssql += ` cast(TABPRO.NOMPRO as varchar(500) character set WIN1252) NOMPRO,  `
        ssql += ` TABARM.NOARM,  `
        ssql += ` TABPRO.BARPRO,  `
        ssql += ` TABPRO.BARPROCX, `
        ssql += ` TABPRO.CODCLI,  `
        ssql += ` TABPRO.DESCRICAO,  `
        ssql += ` TABARM.NOMARM,  `
        ssql += ` TABSEPARA_MOV.QTDESOLIC,  `
        ssql += ` TABSEPARA_MOV.BLOCO, `
        ssql += ` TABSEPARA_MOV.LINHA,  `
        ssql += ` TABSEPARA_MOV.NIVEL,  `
        ssql += ` TABSEPARA_MOV.APTO,  `
        ssql += ` TABSEPARA_MOV.QTDESEPARADO,  `
        ssql += ` TABUN.NOMUN, `
        ssql += ` TABOS_MOV_ITEM.NOPALLET,  `
        ssql += ` TABSEPARA_MOV.OBRIG_LEITOR,  `
        ssql += ` TRANSP.NOMCLI as NOMTRANSP,  `
        ssql += ` CLI.NOCLI as NOCLI, `
        ssql += ` CLI.NOMCLI as NOMCLI,  `
        ssql += ` TABOS_MOV.PEDIDO,  `
        ssql += ` TABOS_MOV.STATUS,  `
        ssql += ` TABOS_MOV.NONF,  `
        ssql += ` TABOS_MOV.NUMARM,  `
        ssql += ` TABOS_MOV.REFCLI `
        ssql += ` from TABSEPARA_MOV `
        ssql += ` inner join TABARM on TABARM.NOARM = TABSEPARA_MOV.NOARM `
        ssql += ` inner join TABPRO on TABPRO.NOPRO = TABSEPARA_MOV.NOPRO `
        ssql += ` inner join TABUN on TABUN.NOUN = TABPRO.NOUN `
        ssql += ` inner join TABOS_MOV on TABOS_MOV.NOOSMOV = TABSEPARA_MOV.NOOSMOV `
        ssql += ` left outer join TABCLI TRANSP on TRANSP.NOCLI = TABOS_MOV.NOTRANSP `
        ssql += ` inner join TABCLI CLI on CLI.NOCLI = TABOS_MOV.NOCLI `
        ssql += ` inner join TABOS_MOV_WMS on TABOS_MOV_WMS.NOOSMOV = TABSEPARA_MOV.NOOSMOV `
        ssql += ` and TABOS_MOV_WMS.ITEMMOV = TABSEPARA_MOV.ITEMNOOSMOV `
        ssql += ` and TABOS_MOV_WMS.NOPRO = TABSEPARA_MOV.NOPRO `
        ssql += ` and TABOS_MOV_WMS.ITEMWMS = TABSEPARA_MOV.ITEMWMS `
        ssql += ` inner join TABOS_MOV_ITEM on TABOS_MOV_ITEM.ITEM = TABSEPARA_MOV.ITEMNOOSMOV `
        ssql += ` and TABOS_MOV_ITEM.NOOSMOV = TABOS_MOV.NOOSMOV `
        ssql += ` where TABSEPARA_MOV.NOSEPARA = ? `
        ssql += ` order by TABSEPARA_MOV.ITEMNOOSMOV `

        executeQuery(ssql, [nosepara], function (err, result) {
            if (err) {
                console.log(ssql, err)
                res.status(500).json(err)
            } else {
                // console.log(ssql)
                const fieldsToClean = [
                    'nompro',
                    'nomcli',
                    'nomtransp',
                    'pedido',
                    'refcli',
                    'codinterno',
                    'numarm',
                    'descricao',
                ]
                // console.log(ssql)
                const cleanResult = cleanResultFields(result, fieldsToClean)
                // console.log(cleanResult.length)
                res.status(200).json(cleanResult)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { consultarSeparacao }
