import {
    executeQuery,
    executeQueryPromise,
    executeSequentialQueries,
} from '../../config/database.js'

async function aceitarViagem(req, res) {
    const { noviagem } = req.body

    if (!noviagem) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um NOVIAGEM' })
    }

    try {
        let sequenceSQL = ` SELECT * FROM `
        sequenceSQL += ` tabviagem_etapa `
        sequenceSQL += ` WHERE noviagem = ${noviagem} `

        // var etapas
        const etapas = await executeQueryPromise(sequenceSQL, [])

        if (etapas?.length == 0 || !etapas) {
            return res.status(400).send({
                message: 'Etapas não geradas para essa viagem.',
            })
        }

        let checkSQL = ` SELECT * FROM `
        checkSQL += ` tabviagem_etapa_resp `
        checkSQL += ` WHERE noviagem = ${noviagem} `

        const etapasResp = await executeQueryPromise(checkSQL, [])

        if (etapasResp?.length >= 4) {
            let updateSQL = `
            UPDATE tabviagem
            SET app_situacao = 1
            WHERE noviagem = ${noviagem}
            RETURNING
                noviagem,
                app_situacao
        `
            await executeQueryPromise(updateSQL, [])
            return res.status(200).send({
                noviagem,
                message: 'Respostas das etapas já estão ativas ou concluidas',
            })
        }

        let queriesArray = []

        // Esse é o for certo
        for (let etapa in etapas) {
            for (let tipo = 0; tipo <= 3; tipo++) {
                let insertSQL = `
                    INSERT INTO tabviagem_etapa_resp (
                        noviagem,
                        itemetapa,
                        item,
                        id,
                        tipo
                    )
                    VALUES (
                        ${noviagem},
                        ${etapas[etapa].item},
                        ${etapas[etapa].sequencia},
                        null,
                        ${tipo}
                    )
                    RETURNING
                        noviagem,
                        itemetapa,
                        item,
                        id,
                        tipo
                `
                queriesArray.push({ sql: insertSQL, params: [] })
            }
        }

        // Esse for está errado, corrigir
        // for (let etapa = 1; etapa <= etapas?.length; etapa++) {
        //     for (let tipo = 0; tipo <= 3; tipo++) {
        //         let insertSQL = `
        //             INSERT INTO tabviagem_etapa_resp (
        //                 noviagem,
        //                 itemetapa,
        //                 item,
        //                 id,
        //                 tipo
        //             )
        //             VALUES (
        //                 ${noviagem},
        //                 ${etapa},
        //                 (SELECT COALESCE(MAX(T1.item), 0) + 1 FROM tabviagem_etapa_resp T1),
        //                 null,
        //                 ${tipo}
        //             )
        //             RETURNING
        //                 noviagem,
        //                 itemetapa,
        //                 item,
        //                 id,
        //                 tipo
        //         `
        //         queriesArray.push({ sql: insertSQL, params: [] })
        //     }
        // }

        let updateSQL = `
            UPDATE tabviagem
            SET app_situacao = 1
            WHERE noviagem = ${noviagem}
            RETURNING
                noviagem,
                app_situacao
        `
        queriesArray.push({ sql: updateSQL, params: [] })

        executeSequentialQueries(queriesArray, function (err, result) {
            if (err) {
                // console.log(queriesArray, err)
                return res.status(500).json({ error: err.toString() })
            } else {
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        console.log(error)
        return res.status(500).send({
            message: 'Falha ao executar operação no banco de dados.',
        })
    }
}

export { aceitarViagem }
