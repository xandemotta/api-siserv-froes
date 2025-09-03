import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function listarDespesasImagensViagem(req, res) {
    const { noviagem } = req.query

    if (!noviagem) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado o código da viagem. ' })
    }

    let ssql = ` SELECT `
    ssql += ` TABVIAGEM_DESP_IMA.noviagem, `
    ssql += ` TABVIAGEM_DESP_IMA.item, `
    ssql += ` TABVIAGEM_DESP_IMA.id, `
    ssql += ` TABVIAGEM_DESP_IMA.datareg, `
    ssql += ` TABVIAGEM_DESP_IMA.imagem `
    ssql += ` FROM `
    ssql += ` TABVIAGEM_DESP_IMA `
    ssql += ` WHERE TABVIAGEM_DESP_IMA.noviagem = ${noviagem} `

    try {
        executeQuery(ssql, [], async function (err, result) {
            if (err) {
                return res.status(500).json(err)
            } else {
                // const fieldsToClean = ['cgccli']
                // const resultClean = cleanResultFields(fieldsToClean, result)
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        return res.sendStatus(500)
    }
}

export { listarDespesasImagensViagem }
