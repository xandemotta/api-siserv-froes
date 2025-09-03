import { executeSequentialQueries } from '../../config/database.js'

async function reentregaItensEtapaResp(req, res) {
    const {
        noviagem,
        item,
        app_situacao,
        reentrega,
        reentrega_motivo,
        reentrega_data,
    } = req.body

    if (!noviagem) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado o código da viagem. ' })
    }

    if (!item) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado o item da viagem. ' })
    }

    if (!app_situacao) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado a situação da etapa. ' })
    }

    if (!reentrega) {
        return res.status(400).send({
            message: 'Precisa ser informado a condição de reentrega da etapa. ',
        })
    }

    if (!reentrega_motivo) {
        return res.status(400).send({
            message: 'Precisa ser informado o motivo de reentrega da etapa. ',
        })
    }

    if (!reentrega_data) {
        return res.status(400).send({
            message: 'Precisa ser informado a data de reentrega da etapa. ',
        })
    }

    try {
        let ssql = ` UPDATE tabviagem_etapa SET `
        ssql += ` tabviagem_etapa.reentrega = '${reentrega}', `
        ssql += ` tabviagem_etapa.reentrega_motivo = '${reentrega_motivo}', `
        ssql += ` tabviagem_etapa.reentrega_data = '${reentrega_data}', `
        ssql += ` tabviagem_etapa.app_situacao = ${app_situacao} `
        ssql += ` WHERE tabviagem_etapa.noviagem = ${noviagem} `
        ssql += ` AND tabviagem_etapa.item = ${item}`
        ssql += ` RETURNING `
        ssql += ` tabviagem_etapa.noviagem, `
        ssql += ` tabviagem_etapa.item, `
        ssql += ` tabviagem_etapa.app_situacao, `
        ssql += ` tabviagem_etapa.reentrega, `
        ssql += ` tabviagem_etapa.reentrega_motivo, `
        ssql += ` tabviagem_etapa.reentrega_data `

        let ssql2 = ` DELETE FROM `
        ssql2 += ` tabviagem_etapa_resp `
        ssql2 += ` WHERE tabviagem_etapa_resp.noviagem = ${noviagem} `
        ssql2 += ` AND tabviagem_etapa_resp.itemetapa = ${item} `
        ssql2 += ` AND (tabviagem_etapa_resp.tipo BETWEEN 1 AND 3)`

        let sqlArray = [
            { sql: ssql, params: [] },
            { sql: ssql2, params: [] },
        ]

        executeSequentialQueries(sqlArray, function (err, result) {
            if (err) {
                return res.status(200).json(err.toString())
            } else {
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        return res.status(500).send({
            message: 'Falha ao executar operação no banco de dados.',
        })
    }
}

export { reentregaItensEtapaResp }
