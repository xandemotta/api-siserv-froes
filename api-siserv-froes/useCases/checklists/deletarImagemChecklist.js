import { executeQuery } from '../../config/database.js'

async function deletarImagemChecklist(req, res) {
    const { item } = req.body

    if (!item) {
        return res.status(400).send({ message: 'Precisa ser informado o ITEM' })
    }

    try {
        let ssql = ` delete from tabos_mov_checklist_imagem where tabos_mov_checklist_imagem.item = ? `

        executeQuery(ssql, [item], function (err, result) {
            if (err) {
                res.status(500).json(err)
            } else {
                res.status(200).json(result)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { deletarImagemChecklist }
