import { executeQuery } from '../../config/database.js'

async function listarPneus(req, res) {
    try {
        const { placa } = req.body

        let ssql = ` SELECT `
        ssql += ` tabpneu.nopneu, `
        ssql += ` tabpneu.nopneumodelo, `
        ssql += ` tabpneu.status, `
        ssql += ` tabpneu.serie, `
        ssql += ` tabpneu.marcafogo, `
        ssql += ` tabpneu.dot, `
        ssql += ` tabpneu.dataaqui, `
        ssql += ` tabpneu.vlraquisicao, `
        ssql += ` tabpneu.nonota, `
        ssql += ` tabpneu.nocli, `
        ssql += ` tabpneu.obs, `
        ssql += ` tabpneu.placa, `
        ssql += ` tabpneu.posicaoequip, `
        ssql += ` tabpneu.noarm, `
        ssql += ` tabpneu.datarodizio, `
        ssql += ` tabpneu.kmrodizio, `
        ssql += ` tabpneu.datainclusao, `
        ssql += ` tabpneu.usuarioinc, `
        ssql += ` tabpneu.nvida, `
        ssql += ` tabpneu.notipopneu, `
        ssql += ` tabpneu.nosituacaopneu, `
        ssql += ` tabpneu.nopneumarca `
        ssql += ` FROM tabpneu `

        placa ? (ssql += ` WHERE placa = '${placa}' `) : (ssql += ` `)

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

export { listarPneus }
