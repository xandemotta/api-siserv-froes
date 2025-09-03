import { executeQuery } from '../../config/database.js'

async function monitorVeiculos(req, res) {
    const { mes, ano } = req.body

    if (!mes || !ano) {
        return res.status(400).send({ message: 'Precisa informar MES e ANO' })
    }
    try {
        let ssql = ` SELECT `
        ssql += ` MONITORVEICULOS.* `
        ssql += ` FROM MONITORVEICULOS(${mes}, ${ano}) `
        ssql += ` order by MONITORVEICULOS.TIPO desc, MONITORVEICULOS.PLACA `

        executeQuery(ssql, [], function (err, result) {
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

export { monitorVeiculos }
