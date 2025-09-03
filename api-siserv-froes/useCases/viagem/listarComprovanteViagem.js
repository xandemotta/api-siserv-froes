import { executeQuery } from '../../config/database.js'
import { dateFirebird } from '../../utils/formatDate.js'
import { getField, hasField } from '../../utils/hasField.js'
import { urlJoin, urlSplit } from '../../utils/urlSplit.js'

async function listarComprovanteViagem(req, res) {
    const { noviagem, itemetapa } = req.body

    let ssql = ` SELECT `

    ssql += `    tabviagem_compr.noviagem, `
    ssql += `    tabviagem_compr.id, `
    ssql += `    tabviagem_compr.itemetapa, `
    ssql += `    tabviagem_compr.recebedor, `
    ssql += `    CAST(tabviagem_compr.imagem AS VARCHAR(500) CHARACTER SET WIN1252)imagem, `
    ssql += `    tabviagem_compr.compr_entrega `

    ssql += ` FROM `

    ssql += ` tabviagem_compr `

    noviagem ? (ssql += ` WHERE tabviagem_compr.noviagem = ${noviagem} `) : ''
    noviagem && itemetapa
        ? (ssql += ` AND tabviagem_compr.itemetapa = ${itemetapa} `)
        : ''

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

export { listarComprovanteViagem }
