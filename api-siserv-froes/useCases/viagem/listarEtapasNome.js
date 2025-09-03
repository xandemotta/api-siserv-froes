import { executeQuery } from '../../config/database.js'

async function listarEtapasNome(req, res) {
    const { noviagem } = req.body

    if (!noviagem) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um NOVIAGEM' })
    }

    let ssql = ` SELECT `
    ssql += ` tabemp.ELO_DESCR_ETAPA0, `
    ssql += ` tabemp.ELO_DESCR_ETAPA1, `
    ssql += ` tabemp.ELO_DESCR_ETAPA2, `
    ssql += ` tabemp.ELO_DESCR_ETAPA3 `

    ssql += ` FROM `
    ssql += ` tabemp `
    ssql += ` inner join tabviagem on tabviagem.NOEMP = tabemp.NOEMP `
    ssql += ` WHERE tabviagem.NOVIAGEM = ${noviagem}`

    try {
        executeQuery(ssql, [], function (err, result) {
            if (err) {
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

export { listarEtapasNome }
