import { executeSequentialQueries } from '../../config/database.js'
import { dateFirebird } from '../../utils/formatDate.js'

async function inserirListaComprovanteViagem(req, res) {
    const { noviagem, itemetapa, recebedor, compr_entrega, imagens } = req.body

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

    if (!imagens) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado a lista de imagens. ' })
    }

    let data = new Date()
    let dataAtual = await dateFirebird(data)

    try {
        const sqlImagesArray = imagens.map((imagem) => {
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
            recebedor
                ? (ssql += `    '${recebedor}', `)
                : (ssql += `    null, `)
            ssql += `    '${imagem.imagem}', `
            compr_entrega
                ? (ssql += `    '${compr_entrega}' `)
                : (ssql += ` 'F' `)
            ssql += ` ) `

            ssql += ` RETURNING `
            ssql += `    tabviagem_compr.noviagem, `
            ssql += `    tabviagem_compr.id, `
            ssql += `    tabviagem_compr.itemetapa, `
            ssql += `    tabviagem_compr.recebedor, `
            ssql += `    tabviagem_compr.imagem, `
            ssql += `    tabviagem_compr.compr_entrega `
            return {
                sql: ssql,
                params: [],
            }
        })

        executeSequentialQueries(sqlImagesArray, function (err, result) {
            if (err) {
                return res.status(200).send({
                    error: true,
                    error_message: err.toString(),
                    retorno_mm: 'Erro ao criar registros das imagens.',
                })
            } else {
                console.log(result)
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        return res.sendStatus(500)
    }
}

export { inserirListaComprovanteViagem }
