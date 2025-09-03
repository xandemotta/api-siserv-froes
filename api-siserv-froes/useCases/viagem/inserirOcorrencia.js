import { executeQuery } from '../../config/database.js'

async function inserirOcorrencia(req, res) {
    const { noviagem, itemetapa, data, latitude, longitude, descricao } =
        req.body

    if (!noviagem) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado o código da viagem. ' })
    }

    if (!itemetapa) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado o item da ocorrencia. ' })
    }

    if (!data) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado a data da ocorrencia. ' })
    }

    if (!descricao) {
        return res.status(400).send({
            message: 'Precisa ser informado a descricao da ocorrencia. ',
        })
    }

    let ssql = ` INSERT INTO `

    ssql += ` tabviagem_ocorrencia `

    ssql += ` ( `
    ssql += `    tabviagem_ocorrencia.noviagem, `
    ssql += `    tabviagem_ocorrencia.id, `
    ssql += `    tabviagem_ocorrencia.itemetapa, `
    ssql += `    tabviagem_ocorrencia.data, `
    ssql += `    tabviagem_ocorrencia.latitude, `
    ssql += `    tabviagem_ocorrencia.longitude, `
    ssql += `    tabviagem_ocorrencia.descricao `
    ssql += ` ) `

    ssql += ` VALUES `

    ssql += ` ( `
    ssql += `    ${noviagem}, `
    ssql += `    (SELECT COALESCE(MAX(T1.id),0)+1 FROM tabviagem_ocorrencia T1), `
    ssql += `    ${itemetapa}, `
    ssql += `    '${data}', `
    latitude ? (ssql += `    '${latitude}', `) : (ssql += `    null, `)
    longitude ? (ssql += `    '${longitude}', `) : (ssql += `    null, `)
    ssql += `    '${descricao}' `
    ssql += ` ) `

    ssql += ` RETURNING `
    ssql += `    tabviagem_ocorrencia.noviagem, `
    ssql += `    tabviagem_ocorrencia.id, `
    ssql += `    tabviagem_ocorrencia.itemetapa, `
    ssql += `    tabviagem_ocorrencia.data,`
    ssql += `    tabviagem_ocorrencia.latitude, `
    ssql += `    tabviagem_ocorrencia.longitude, `
    ssql += `    tabviagem_ocorrencia.descricao `

    try {
        executeQuery(ssql, [], async function (err, result) {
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

export { inserirOcorrencia }
