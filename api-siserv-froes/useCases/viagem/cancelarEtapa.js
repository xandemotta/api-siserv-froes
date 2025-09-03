import {
    executeQueryPromise,
    executeSequentialQueries,
} from '../../config/database.js'

async function cancelarEtapa(req, res) {
    const { noviagem, sequencia, cancelar_motivo, cancelar_data } = req.body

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

    if (!cancelar_motivo) {
        return res.status(400).send({
            message:
                'Precisa ser informado o motivo de cancelamento da etapa. ',
        })
    }

    if (!cancelar_data) {
        return res.status(400).send({
            message: 'Precisa ser informado a data de cancelamento da etapa. ',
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
                    'Respostas das etapas já estão concluidas. Não é possivel cancelar.',
            })
        }

        let ssql = ` UPDATE tabviagem_etapa SET `
        ssql += ` tabviagem_etapa.cancelar = 'T', `
        ssql += ` tabviagem_etapa.cancelar_motivo = '${cancelar_motivo}', `
        ssql += ` tabviagem_etapa.cancelar_data = '${cancelar_data}', `
        ssql += ` tabviagem_etapa.app_situacao = 2 `
        ssql += ` WHERE tabviagem_etapa.noviagem = ${noviagem} `
        ssql += ` AND tabviagem_etapa.sequencia = ${sequencia}`
        ssql += ` RETURNING `
        ssql += ` tabviagem_etapa.noviagem, `
        ssql += ` tabviagem_etapa.item, `
        ssql += ` tabviagem_etapa.app_situacao, `
        ssql += ` tabviagem_etapa.cancelar, `
        ssql += ` tabviagem_etapa.cancelar_motivo, `
        ssql += ` tabviagem_etapa.cancelar_data `

        let ssql2 = ` UPDATE tabviagem_etapa_resp SET `
        ssql2 += ` tabviagem_etapa_resp.concluido = 'T' `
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

export { cancelarEtapa }
