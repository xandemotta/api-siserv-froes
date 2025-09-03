import { executeQuery } from '../../config/database.js'

async function avisoManutencaoPreventiva(req, res) {
    try {
        let ssql = ` select `
        ssql += ` CAST(painel_manutprev.nomtipmanutprev AS varchar(50) character SET WIN1252)nomtipmanutprev, `
        ssql += ` painel_manutprev.placa, `
        ssql += ` painel_manutprev.datagend, `
        ssql += ` painel_manutprev.perc, `
        ssql += ` painel_manutprev.kmant, `
        ssql += ` painel_manutprev.kmatual, `
        ssql += ` 'VEICULO', `
        ssql += ` painel_manutprev.nivelprevencao, `
        ssql += ` painel_manutprev.placa, `
        ssql += `  painel_manutprev.kmmanut `
        ssql += ` from `
        ssql += ` painel_manutprev(null) `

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

export { avisoManutencaoPreventiva }
