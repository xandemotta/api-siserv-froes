import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function listarDespesasViagem(req, res) {
    const { noviagem, cpf_motorista } = req.query

    let ssql = ` SELECT `
    ssql += ` TABVIAGEM_DESP.noviagem, `
    ssql += ` TABVIAGEM_DESP.item, `
    ssql += ` TABVIAGEM_DESP.datareg, `
    ssql += ` TABVIAGEM_DESP.dataalt, `
    ssql += ` TABVIAGEM_DESP.usuario, `
    ssql += ` TABVIAGEM_DESP.valor, `
    ssql += ` TABVIAGEM_DESP.obs, `
    ssql += ` MOTORISTA.cgccli `
    ssql += ` FROM `
    ssql += ` TABVIAGEM_DESP `
    ssql += ` INNER JOIN TABVIAGEM ON TABVIAGEM.noviagem = TABVIAGEM_DESP.noviagem `
    ssql += ` LEFT OUTER JOIN TABCLI MOTORISTA ON MOTORISTA.nocli = TABVIAGEM.nomot `
    ssql += ` WHERE TABVIAGEM_DESP.noviagem > 0 `

    noviagem ? (ssql += ` AND TABVIAGEM_DESP.noviagem = ${noviagem} `) : null

    cpf_motorista
        ? (ssql += ` AND MOTORISTA.cgccli = '${cpf_motorista}' `)
        : null

    try {
        executeQuery(ssql, [], async function (err, result) {
            if (err) {
                return res.status(500).json(err)
            } else {
                const fieldsToClean = ['cgccli']
                const resultClean = cleanResultFields(result, fieldsToClean)
                return res.status(200).json(resultClean)
            }
        })
    } catch (error) {
        return res.sendStatus(500)
    }
}

export { listarDespesasViagem }
