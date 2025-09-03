import { executeSequentialQueries } from '../../config/database.js'
import { dateFirebird } from '../../utils/formatDate.js'

async function inserirDespesasImagensViagem(req, res) {
    const { noviagem, imagens } = req.body

    if (!noviagem) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado o código da viagem. ' })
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
            let ssql = ` INSERT INTO TABVIAGEM_DESP_IMA`
            ssql += ` ( `
            ssql += `   TABVIAGEM_DESP_IMA.noviagem, `
            ssql += `   TABVIAGEM_DESP_IMA.item, `
            ssql += `   TABVIAGEM_DESP_IMA.id, `
            ssql += `   TABVIAGEM_DESP_IMA.datareg, `
            ssql += `   TABVIAGEM_DESP_IMA.imagem `
            ssql += ` ) `
            ssql += ` VALUES `
            ssql += ` ( `
            ssql += `   ${noviagem}, `
            ssql += `   ${imagem.item}, `
            ssql += `   ${imagem.id}, `
            ssql += `   '${dataAtual}', `
            ssql += `   '${imagem.imagem}' `
            ssql += ` ) `
            ssql += ` RETURNING `
            ssql += `    TABVIAGEM_DESP_IMA.noviagem, `
            ssql += `    TABVIAGEM_DESP_IMA.item, `
            ssql += `    TABVIAGEM_DESP_IMA.id, `
            ssql += `    TABVIAGEM_DESP_IMA.datareg, `
            ssql += `    TABVIAGEM_DESP_IMA.imagem `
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
                // console.log(result)
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        return res.sendStatus(500)
    }
}

export { inserirDespesasImagensViagem }
