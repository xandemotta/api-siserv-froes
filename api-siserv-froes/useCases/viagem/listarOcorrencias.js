import { executeQuery } from '../../config/database.js'

async function listarOcorrencias(req, res) {
    const { noviagem } = req.body

    if (!noviagem) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado o código da viagem. ' })
    }

    let ssql = ` SELECT `

    ssql += `    tabviagem_ocorrencia.noviagem, `
    ssql += `    tabviagem_ocorrencia.id, `
    ssql += `    tabviagem_ocorrencia.itemetapa, `
    ssql += `    tabviagem_ocorrencia.data, `
    ssql += `    tabviagem_ocorrencia.latitude, `
    ssql += `    tabviagem_ocorrencia.longitude, `
    ssql += `    tabviagem_ocorrencia.descricao `

    ssql += ` FROM `

    ssql += ` tabviagem_ocorrencia `

    noviagem
        ? (ssql += ` WHERE tabviagem_ocorrencia.noviagem = ${noviagem} `)
        : (ssql += ` `)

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

export { listarOcorrencias }
