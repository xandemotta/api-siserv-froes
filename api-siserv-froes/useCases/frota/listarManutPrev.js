import { executeQuery } from '../../config/database.js'
import { dateFirebird } from '../../utils/formatDate.js'

async function listarManutPrev(req, res) {
    try {
        let ssql = ` SELECT `

        ssql += ` nomanutprev, `
        ssql += ` tabmanutprev.placa, `
        ssql += ` tabmanutprev.usuario, `
        ssql += ` marca, `
        ssql += ` modelo, `
        ssql += ` chassi, `
        ssql += ` renavan `

        ssql += ` from `

        ssql += ` tabmanutprev `

        ssql += ` join `

        ssql += ` tabfro on tabmanutprev.placa = tabfro.placa `

        ssql += ` ORDER BY tabmanutprev.nomanutprev DESC`

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                console.log(err)
                res.status(500).json(err)
            } else {
                res.status(200).json(result)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { listarManutPrev }
