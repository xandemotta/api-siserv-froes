import { executeQuery } from '../../config/database.js'

async function enderecosLista(req, res) {
    const { noarm } = req.body

    try {
        let ssql = ` SELECT `
        ssql += ` tabend.NOARM, `
        ssql += ` tabend.LINHA, `
        ssql += ` tabend.BLOCO, `
        ssql += ` tabend.NIVEL, `
        ssql += ` tabend.APTO `
        ssql += ` FROM tabend `
        ssql += ` WHERE (tabend.INATIVO IS NULL OR tabend.INATIVO = 'F') `
        noarm ? (ssql += ` AND tabend.NOARM = ${noarm} `) : (ssql += ` `)

        ssql += ` ORDER BY tabend.NOARM `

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

export { enderecosLista }
