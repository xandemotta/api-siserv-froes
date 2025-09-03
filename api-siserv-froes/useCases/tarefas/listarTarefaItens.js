import { executeQuery } from '../../config/database.js'

async function listarTarefaItens(req, res) {
    const { noosmov } = req.body

    if (!noosmov) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um NOOSMOV' })
    }

    try {
        let ssql = ` select `
        ssql += ` NOOSMOV, `
        ssql += ` NOPRO, `
        ssql += ` ITEM, `
        ssql += ` QTDE, `
        ssql += ` QTDECOLETADO, `
        ssql += ` STATUS, `
        ssql += ` NOARM, `
        ssql += ` VLRUNIT, `
        ssql += ` NOOS, `
        ssql += ` PESOCX, `
        ssql += ` PESOLIQ, `
        ssql += ` KG_ENT, `
        ssql += ` KG_ENTLIQ, `
        ssql += ` USUARIO, `
        ssql += ` LOTE, `
        ssql += ` DATAVALIDADE, `
        ssql += ` VLRUNITNF, `
        ssql += ` QTDECOLETAR, `
        ssql += ` QTDESEPARADO, `
        ssql += ` METROS, `
        ssql += ` FATORCONV, `
        ssql += ` IPI_ALIQ, `
        ssql += ` ICMS_ALIQ, `
        ssql += ` PALLETUNICO, `
        ssql += ` NOPALLET, `
        ssql += ` DATAFABRICACAO, `
        ssql += ` TOTALMETROS, `
        ssql += ` LINHA, `
        ssql += ` BLOCO, `
        ssql += ` NIVEL, `
        ssql += ` APTO, `
        ssql += ` PALLET_MISTO `
        ssql += ` from TABOS_MOV_ITEM `
        ssql += ` where NOOSMOV = ${noosmov} `
        ssql += ` order by NOOSMOV DESC `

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

export { listarTarefaItens }
