import {
    executeQueryPromise,
    executeSequentialQueries,
} from '../../config/database.js'

async function reiniciarEtapa(req, res) {
    const { noviagem, sequencia, reentrega_motivo, reentrega_data } = req.body

    if (!noviagem) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado o código da viagem. ' })
    }

    if (!sequencia) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado o sequencia da viagem. ' })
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
        let sequenceSQL = ` SELECT * FROM `
        sequenceSQL += ` tabviagem_etapa `
        sequenceSQL += ` WHERE noviagem = ${noviagem} `

        const etapas = await executeQueryPromise(sequenceSQL, [])

        if (etapas?.length == 0 || !etapas) {
            return res.status(400).send({
                message: 'Etapas não geradas para essa viagem.',
            })
        }

        let checkSQL = ` SELECT * FROM `
        checkSQL += ` tabviagem_etapa_resp `
        checkSQL += ` WHERE noviagem = ${noviagem} `
        checkSQL += ` AND itemetapa = ${sequencia} `

        const etapasResp = await executeQueryPromise(checkSQL, [])

        if (etapasResp.every((etapaResp) => etapaResp.concluido == 'T')) {
            return res.status(400).send({
                message:
                    'Respostas das etapas já estão concluidas. Não é possivel reiniciar.',
            })
        }

        let ssql = ` UPDATE tabviagem_etapa SET `
        ssql += ` tabviagem_etapa.reentrega = 'T', `
        ssql += ` tabviagem_etapa.reentrega_motivo = '${reentrega_motivo}', `
        ssql += ` tabviagem_etapa.reentrega_data = '${reentrega_data}', `
        ssql += ` tabviagem_etapa.app_situacao = 1 `
        ssql += ` WHERE tabviagem_etapa.noviagem = ${noviagem} `
        ssql += ` AND tabviagem_etapa.sequencia = ${sequencia}`
        ssql += ` RETURNING `
        ssql += ` tabviagem_etapa.noviagem, `
        ssql += ` tabviagem_etapa.item, `
        ssql += ` tabviagem_etapa.app_situacao, `
        ssql += ` tabviagem_etapa.reentrega, `
        ssql += ` tabviagem_etapa.reentrega_motivo, `
        ssql += ` tabviagem_etapa.reentrega_data `

        let ssql2 = ` UPDATE tabviagem_etapa_resp SET `
        ssql2 += ` tabviagem_etapa_resp.concluido = NULL `
        ssql2 += ` WHERE tabviagem_etapa_resp.noviagem = ${noviagem} `
        ssql2 += ` AND tabviagem_etapa_resp.itemetapa = ${sequencia} `
        // ssql2 += ` AND (tabviagem_etapa_resp.tipo BETWEEN 0 AND 3)`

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

export { reiniciarEtapa }
