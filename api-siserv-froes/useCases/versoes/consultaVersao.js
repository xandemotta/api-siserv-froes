import { executeQuery } from '../../config/database.js'

async function consultaVersao(req, res) {
    try {
        let ssql = ` select `
        ssql += ` TABVER.nover, `
        ssql += ` TABVER.versao, `
        ssql += ` TABVER.data, `
        ssql += ` TABVER.cnpjlicenca `
        ssql += ` from TABVER`
        // ssql += ` ORDER BY TABVER.nover DESC `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                console.log(err, ssql)
                return res.status(500).json(err)
            } else {
                let formattedResult

                formattedResult = result.map((version) => {
                    let versao = version?.versao
                    return parseInt(versao.replaceAll('.', ''))
                })

                formattedResult.sort()

                // if (Array.isArray(result) && result.length > 0) {
                //     formattedResult = result[0]
                // } else {
                //     formattedResult = null
                // }
                return res
                    .status(200)
                    .json(formattedResult[formattedResult.length - 1])
            }
        })
    } catch (error) {
        return res.sendStatus(500)
    }
}

export { consultaVersao }
