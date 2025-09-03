import { executeQuery, executeQueryPromise } from '../../config/database.js'

async function avancarEtapa(req, res) {
    try {
        const { noviagem, data, km, longitude, latitude } = req.body

        if (!noviagem) {
            return res
                .status(400)
                .send({ message: 'Precisa ser informado o código da viagem. ' })
        }

        // if (!sequencia) {
        //     return res.status(400).send({
        //         message: 'Precisa ser informado a sequencia da viagem. ',
        //     })
        // }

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
        // checkSQL += ` AND itemetapa = ${sequencia} `

        const etapasResp = await executeQueryPromise(checkSQL, [])

        if (etapasResp.every((etapaResp) => etapaResp.concluido == 'T')) {
            return res.status(200).send({
                message: 'Etapas já concluidas.',
            })
        }

        if (
            etapasResp.every(
                (etapaResp) =>
                    etapaResp.concluido == null || etapaResp.concluido == 'F'
            )
        ) {
            let emViagemSQL = ` UPDATE tabviagem SET `
            emViagemSQL += ` tabviagem.APP_SITUACAO = 2 `
            emViagemSQL += ` WHERE noviagem = ${noviagem} `

            await executeQueryPromise(emViagemSQL, [])
        }

        let ssql = ` UPDATE tabviagem_etapa_resp SET `
        ssql += ` tabviagem_etapa_resp.CONCLUIDO = 'T', `
        ssql += ` tabviagem_etapa_resp.DATA = '${data}', `
        ssql += ` tabviagem_etapa_resp.KM = ${km}, `
        ssql += ` tabviagem_etapa_resp.LATITUDE = '${latitude}', `
        ssql += ` tabviagem_etapa_resp.LONGITUDE = '${longitude}' `
        ssql += ` WHERE tabviagem_etapa_resp.ITEM = ( `
        ssql += `   SELECT FIRST 1 tabviagem_etapa_resp.ITEM `
        ssql += `   FROM tabviagem_etapa_resp `
        ssql += `   where (tabviagem_etapa_resp.CONCLUIDO <> 'T' or tabviagem_etapa_resp.CONCLUIDO is null) `
        ssql += `   and tabviagem_etapa_resp.NOVIAGEM = ${noviagem} `
        ssql += `   ORDER BY item `
        ssql += ` ) `
        ssql += ` AND tabviagem_etapa_resp.NOVIAGEM = ${noviagem} `
        ssql += ` AND tabviagem_etapa_resp.TIPO = ( `
        ssql += `   select first 1 TABVIAGEM_ETAPA_RESP.TIPO `
        ssql += `   FROM TABVIAGEM_ETAPA_RESP `
        ssql += `   WHERE (TABVIAGEM_ETAPA_RESP.CONCLUIDO <> 'T' or TABVIAGEM_ETAPA_RESP.CONCLUIDO is null) `
        ssql += `   AND TABVIAGEM_ETAPA_RESP.NOVIAGEM = ${noviagem} `
        ssql += `   ORDER BY item `
        ssql += ` ) `
        ssql += ` RETURNING `
        ssql += ` tabviagem_etapa_resp.noviagem, `
        ssql += ` tabviagem_etapa_resp.itemetapa, `
        ssql += ` tabviagem_etapa_resp.item, `
        ssql += ` tabviagem_etapa_resp.tipo, `
        ssql += ` tabviagem_etapa_resp.data, `
        ssql += ` tabviagem_etapa_resp.km, `
        ssql += ` tabviagem_etapa_resp.latitude, `
        ssql += ` tabviagem_etapa_resp.longitude, `
        ssql += ` tabviagem_etapa_resp.concluido `

        let ssql2 = ` UPDATE tabviagem_etapa SET `
        ssql2 += ` tabviagem_etapa.app_situacao = 1 `
        ssql2 += ` WHERE noviagem = ${noviagem} `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                console.log(ssql, err)
                return res.status(500).json(err)
            } else {
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        console.log(error)
        return res.sendStatus(500)
    }
}

export { avancarEtapa }
