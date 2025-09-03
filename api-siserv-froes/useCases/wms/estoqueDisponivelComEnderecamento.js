import { executeQuery } from '../../config/database.js'
import { formatCnpj } from '../../utils/formatCNPJ.js'

async function estoqueDisponivelComEnderecamento(req, res) {
    const { cnpj } = req.query

    try {
        let ssql = ` select TABOS.pedido, TABOS.datamov, TABPRO.codcli, TABPRO.nompro,  TABOS.nonf, TABOS.refcli,
    (select sum(coalesce(PROCURAPROD_WMS.qtde,0))
       from PROCURAPROD_WMS(tabwms.nopro, tabwms.noarm, null, null)
      where BLOCO    = tabwms.bloco
        and LINHA    = tabwms.linha
        and NIVEL    = tabwms.nivel
        and APTO     = tabwms.apto
        and NOOS     = tabwms.noos
        and ITEM     = tabwms.item )disponivel,

    (select sum(coalesce(PROCURAPROD_WMS.qtdereserv,0))
       from PROCURAPROD_WMS(tabwms.nopro, tabwms.noarm, null, null)
      where BLOCO    = tabwms.bloco
        and LINHA    = tabwms.linha
        and NIVEL    = tabwms.nivel
        and APTO     = tabwms.apto
        and NOOS     = tabwms.noos
        and ITEM     = tabwms.item )qtdereserv,

    (coalesce(TABOS_PRO.PESOCX,0) * coalesce(TABWMS.qtde,0))PESOBRDISP,
    (coalesce(TABWMS.QTDE,0) * coalesce(TABOS_PRO.VLRUNIT,0))VLRMERC,
    TABARM.NOMARM, tabwms.linha RUA, TABWMS.bloco BLOCO, tabwms.nivel NIVEL, tabwms.apto APTO

        from TABWMS
        inner join TABOS on TABOS.NOOS = TABWMS.NOOS
        left outer join TABOS_PRO on TABOS_PRO.NOOS = TABOS.NOOS
                                 and TABOS_PRO.ITEM = TABWMS.ITEM
       inner join tabpro ON TABPRO.NOPRO = TABWMS.nopro
        left outer join TABUN on TABUN.NOUN = TABPRO.NOUN
        left outer join TABARM on TABARM.NOARM = TABWMS.NOARM
        left outer join TABCLI on TABCLI.NOCLI = TABOS.NOCLI
       where TABWMS.qtde > 0 `
        cnpj
            ? (ssql += ` and ( TABCLI.cgccli = '${formatCnpj(cnpj)}' ) `)
            : (ssql += ``)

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

export { estoqueDisponivelComEnderecamento }
