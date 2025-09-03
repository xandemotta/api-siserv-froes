import {
    executeQueryPromise,
    executeSequentialQueries,
} from '../../config/database.js'

async function ativarEtapa(req, res) {
    const { noviagem, sequencia } = req.body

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
        // checkSQL += ` AND itemetapa = ${sequencia} ` // errado
        checkSQL += ` AND item = ${sequencia} ` // certo

        const etapasResp = await executeQueryPromise(checkSQL, [])

        if (etapasResp.every((etapaResp) => etapaResp.concluido == 'T')) {
            return res.status(400).send({
                message:
                    'Respostas das etapas já estão concluidas. Não é possivel ativar.',
            })
        }

        let ssql = ` UPDATE tabviagem_etapa SET `
        ssql += ` tabviagem_etapa.app_situacao = 1 `
        ssql += ` WHERE tabviagem_etapa.noviagem = ${noviagem} `
        ssql += ` AND tabviagem_etapa.sequencia = ${sequencia}`
        ssql += ` RETURNING `
        ssql += ` tabviagem_etapa.noviagem, `
        ssql += ` tabviagem_etapa.item, `
        ssql += ` tabviagem_etapa.app_situacao `

        let sqlArray = [{ sql: ssql, params: [] }]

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

export { ativarEtapa }
