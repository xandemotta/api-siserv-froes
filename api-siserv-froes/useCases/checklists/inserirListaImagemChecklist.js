import { executeSequentialQueries } from '../../config/database.js'
import { dateFirebird } from '../../utils/formatDate.js'

async function inserirListaImagemChecklist(req, res) {
    const { noosmov, nochecklistwms, imagens } = req.body

    if (!noosmov) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado uma noosmov. ' })
    }

    if (!nochecklistwms) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado o nochecklistwms. ' })
    }

    if (imagens.length == 0) {
        return res.status(400).send({
            message: 'Não foi recebido uma lista de links de imagem. ',
        })
    }

    try {
        const sqlImagesArray = imagens.map((imagem) => {
            let ssql = ` INSERT into tabos_mov_checklist_imagem `
            ssql += ` (noosmov, nochecklistwms, link) `
            ssql += ` values `
            ssql += ` ( ${noosmov}, ${nochecklistwms}, '${imagem.link}' ) `
            ssql += ` ( ? , ? , ? ) `
            ssql += ` RETURNING noosmov, nochecklistwms, link `
            return {
                sql: ssql,
                params: [],
            }
        })

        executeSequentialQueries(sqlImagesArray, function (err, result) {
            if (err) {
                console.log('at sqlImagesArray')
                console.log(err.toString())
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
        console.log(error.toString())
        return res.sendStatus(500)
    }
}

export { inserirListaImagemChecklist }
