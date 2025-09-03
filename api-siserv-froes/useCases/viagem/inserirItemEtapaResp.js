import { executeSequentialQueries } from '../../config/database.js'

async function inserirItemEtapaResp(req, res) {
    const {
        noviagem,
        sequencia,
        app_situacao,
        tipo,
        data,
        km,
        longitude,
        latitude,
    } = req.body

    if (!noviagem) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um NOVIAGEM' })
    }

    if (!sequencia) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado uma SEQUENCIA' })
    }

    if (!tipo) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um TIPO' })
    }

    if (!longitude) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado uma LONGITUDE' })
    }

    if (!latitude) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado uma LATITUDE' })
    }

    if (!app_situacao) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado a situação do APP. ' })
    }

    try {
        let ssql = ` INSERT INTO `

        ssql += ` tabviagem_etapa_resp `

        ssql += ` ( `
        ssql += `  noviagem, `
        ssql += `  itemetapa, `
        ssql += `  item, `
        ssql += `  id, `
        ssql += `  tipo, `
        ssql += `  data, `
        ssql += `  km, `
        ssql += `  longitude, `
        ssql += `  latitude `
        ssql += ` ) `

        ssql += ` VALUES `

        ssql += ` ( `
        ssql += `  ${noviagem}, `
        ssql += `  ${sequencia}, `
        ssql += `  (SELECT COALESCE(MAX(T1.item),0)+1 FROM tabviagem_etapa_resp T1), `
        ssql += `  null, `
        tipo ? (ssql += `  ${parseInt(tipo)}, `) : (ssql += `  0, `)
        ssql += `  '${data}', `
        km ? (ssql += `  ${km}, `) : (ssql += ` null ,`)
        ssql += `  '${longitude}', `
        ssql += `  '${latitude}' `
        ssql += ` ) `

        ssql += ` RETURNING `
        ssql += ` noviagem, `
        ssql += ` itemetapa, `
        ssql += ` item, `
        ssql += ` id, `
        ssql += ` tipo, `
        ssql += ` data, `
        ssql += ` km, `
        ssql += ` longitude,`
        ssql += ` latitude `

        let ssql2 = ` UPDATE tabviagem_etapa SET `
        ssql2 += ` tabviagem_etapa.app_situacao = ${app_situacao}`
        ssql2 += ` WHERE tabviagem_etapa.noviagem = ${noviagem} `
        ssql2 += ` AND tabviagem_etapa.sequencia = ${sequencia}`
        ssql2 += ` RETURNING `
        ssql2 += ` tabviagem_etapa.noviagem, `
        ssql2 += ` tabviagem_etapa.sequencia, `
        ssql2 += ` tabviagem_etapa.app_situacao `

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

export { inserirItemEtapaResp }
