import { executeQuery } from '../../config/database.js'
import { dateFirebird } from '../../utils/formatDate.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function inserirDespesaViagem(req, res) {
    const { noviagem, valor, obs } = req.body
    let data = new Date()
    let dataAtual = await dateFirebird(data)

    let ssql = ` INSERT INTO TABVIAGEM_DESP `
    ssql += ` ( `
    ssql += ` TABVIAGEM_DESP.noviagem, `
    ssql += ` TABVIAGEM_DESP.item, `
    ssql += ` TABVIAGEM_DESP.datareg, `
    ssql += ` TABVIAGEM_DESP.dataalt, `
    ssql += ` TABVIAGEM_DESP.usuario, `
    ssql += ` TABVIAGEM_DESP.valor, `
    ssql += ` TABVIAGEM_DESP.obs `
    ssql += ` ) `
    ssql += ` VALUES `
    ssql += ` ${noviagem}, `
    ssql += ` SELECT COALESCE(MAX(ITEM), 0) AS ITEM FROM TABVIAGEM_DESP WHERE NOVIAGEM = ${noviagem}, `
    ssql += ` '${dataAtual}', `
    ssql += ` '${dataAtual}', `
    ssql += ` 'ADMIN', `
    ssql += ` ${valor}, `
    ssql += ` '${obs}' `
    ssql += ` RETURNING `
    ssql += ` TABVIAGEM_DESP.noviagem, `
    ssql += ` TABVIAGEM_DESP.item, `
    ssql += ` TABVIAGEM_DESP.datareg, `
    ssql += ` TABVIAGEM_DESP.dataalt, `
    ssql += ` TABVIAGEM_DESP.usuario, `
    ssql += ` TABVIAGEM_DESP.valor, `
    ssql += ` TABVIAGEM_DESP.obs `

    try {
        executeQuery(ssql, [], async function (err, result) {
            if (err) {
                console.log(ssql, err)
                return res.status(500).json(err)
            } else {
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        return res.sendStatus(500)
    }
}

export { inserirDespesaViagem }
