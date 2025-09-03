import { executeQuery } from '../../config/database.js'

async function deletarItensEtapaResp(req, res) {
    try {
        const { noviagem, itemetapa } = req.body

        if ((noviagem === null) | (noviagem === undefined)) {
            return res.status(200).json({
                error: true,
                retorno_mm: 'Precisa informar o código da viagem',
            })
        }

        if ((itemetapa === null) | (itemetapa === undefined)) {
            return res.status(200).json({
                error: true,
                retorno_mm: 'Precisa informar a etapa da viagem',
            })
        }

        let ssql = ` DELETE FROM `
        ssql += ` tabviagem_etapa_resp `
        ssql += ` WHERE tabviagem_etapa_resp.noviagem = ${noviagem} `
        ssql += ` AND tabviagem_etapa_resp.itemetapa = ${itemetapa} `
        ssql += ` AND (tabviagem_etapa_resp.tipo BETWEEN 1 AND 3)`

        executeQuery(ssql, [noviagem], function (err, result) {
            if (err) {
                console.log(err, ssql)
                return res.status(500).json(err)
            } else {
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        return res.sendStatus(500)
    }
}

export { deletarItensEtapaResp }
