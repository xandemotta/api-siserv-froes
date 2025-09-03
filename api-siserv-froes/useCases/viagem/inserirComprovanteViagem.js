import { executeQuery } from '../../config/database.js'
import { dateFirebird } from '../../utils/formatDate.js'
import { getField, hasField } from '../../utils/hasField.js'
import { urlJoin, urlSplit } from '../../utils/urlSplit.js'

async function inserirComprovanteViagem(req, res) {
    const { noviagem, id, itemetapa, recebedor, imagem, compr_entrega } =
        req.body

    if (!noviagem) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado o código da viagem. ' })
    }

    if (!itemetapa) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado o item da etapa. ' })
    }

    if (!imagem) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado a URL da imagem. ' })
    }

    let ssql = ` INSERT INTO `

    ssql += ` tabviagem_compr `

    ssql += ` ( `
    ssql += `    tabviagem_compr.noviagem, `
    ssql += `    tabviagem_compr.id, `
    ssql += `    tabviagem_compr.itemetapa, `
    ssql += `    tabviagem_compr.recebedor, `
    ssql += `    tabviagem_compr.imagem, `
    ssql += `    tabviagem_compr.compr_entrega `
    ssql += ` ) `

    ssql += ` VALUES `

    ssql += ` ( `
    ssql += `    ${noviagem}, `
    ssql += `    (SELECT COALESCE(MAX(T1.id),0)+1 FROM tabviagem_compr T1), `
    ssql += `    ${itemetapa}, `
    recebedor ? (ssql += `    '${recebedor}', `) : (ssql += `    null, `)
    ssql += `    '${imagem}', `
    compr_entrega ? (ssql += `    '${compr_entrega}' `) : (ssql += ` 'F' `)
    ssql += ` ) `

    ssql += ` RETURNING `
    ssql += `    tabviagem_compr.noviagem, `
    ssql += `    tabviagem_compr.id, `
    ssql += `    tabviagem_compr.itemetapa, `
    ssql += `    tabviagem_compr.recebedor, `
    ssql += `    tabviagem_compr.imagem, `
    ssql += `    tabviagem_compr.compr_entrega `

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

export { inserirComprovanteViagem }
