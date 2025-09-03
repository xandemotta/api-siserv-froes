import { executeQuery } from '../../config/database.js'

async function wmsTarefas(req, res) {
    const { noseparador } = req.body
    try {
        let ssql = ` SELECT * FROM `
        noseparador
            ? (ssql += ` torre_wms_tarefas(${noseparador}) `)
            : (ssql += ` torre_wms_tarefas(null) `)

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                console.log(err, ssql)
                res.status(500).json(err)
            } else {
                res.status(200).json(result)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { wmsTarefas }
