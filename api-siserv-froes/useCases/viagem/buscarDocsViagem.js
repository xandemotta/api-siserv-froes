import {
    executeQuery,
    executeQueryPromise,
    executeSequentialQueries,
} from '../../config/database.js'
import { uploadFile } from '../../utils/uploadFile.js'

async function buscarDocsViagem(req, res) {
    const { noviagem } = req.query

    if (!noviagem) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado o código da viagem. ' })
    }

    try {
        let filePath = 'C:\\Atalho Siserv\\PDF NFSe\\teste.pdf'

        const { filename, url } = uploadFile(filePath)
    } catch (error) {
        return res.status(500).send({
            message: 'Falha ao executar operação no banco de dados.',
        })
    }
}

export { buscarDocsViagem }
