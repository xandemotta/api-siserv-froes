import { executeQuery } from '../../config/database.js'

async function listarItensEtapaResp(req, res) {
    try {
        const { noviagem } = req.body

        let ssql = ` select `
        ssql += ` TABVIAGEM_ETAPA_RESP.noviagem, `
        ssql += ` TABVIAGEM_ETAPA_RESP.itemetapa, `
        ssql += ` TABVIAGEM_ETAPA_RESP.item, `
        ssql += ` TABVIAGEM_ETAPA_RESP.tipo, `
        ssql += ` TABVIAGEM_ETAPA_RESP.data, `
        ssql += ` TABVIAGEM_ETAPA_RESP.km, `
        ssql += ` TABVIAGEM_ETAPA_RESP.concluido `
        ssql += ` from TABVIAGEM_ETAPA_RESP `
        ssql += ` where TABVIAGEM_ETAPA_RESP.noviagem = ? `

        executeQuery(ssql, [noviagem], function (err, result) {
            if (err) {
                return res.status(500).json(err)
            } else {
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        return res.sendStatus(500)
    }
}

export { listarItensEtapaResp }
