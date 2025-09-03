import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function atualizarProduto(req, res) {
    const { nopro, barpro, barprocx } = req.body

    if (!nopro) {
        return res.status(400).send({ message: 'Precisa informar um NOPRO' })
    }

    try {
        let ssql = ` UPDATE TABPRO SET `
        barpro ? (ssql += ` tabpro.barpro = '${barpro}', `) : (ssql += ``)
        barprocx ? (ssql += ` tabpro.barprocx = '${barprocx}', `) : (ssql += ``)
        ssql += ` tabpro.nopro = ${nopro} `
        ssql += ` WHERE tabpro.NOPRO = ${nopro} `
        ssql += ` RETURNING `
        ssql += ` tabpro.nopro, `
        ssql += ` tabpro.barpro, `
        ssql += ` tabpro.barprocx `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                console.log(ssql, err)
                res.status(500).json(err)
            } else {
                res.status(200).json(result)
            }
        })
    } catch (error) {
        console.log(error.toString())
        res.sendStatus(500)
    }
}

export { atualizarProduto }
