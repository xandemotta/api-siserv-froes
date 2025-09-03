import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function listaArmazens(req, res) {
    try {
        let ssql = `SELECT `
        ssql += ` tabarm.NOARM, `
        ssql += ` tabarm.NOMARM, `
        ssql += ` tabarm.USUARIO, `
        ssql += ` tabarm.AVAR, `
        ssql += ` tabarm.PADRAO, `
        ssql += ` tabarm.NOEMP, `
        ssql += ` tabarm.INATIVO, `
        ssql += ` tabarm.AVISAR_END_OCUP, `
        ssql += ` tabarm.BLOQ_END_OCUP `
        ssql += ` FROM tabarm `
        ssql += ` WHERE tabarm.INATIVO IS NULL OR tabarm.inativo = 'F'`

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                res.status(500).json(err)
            } else {
                const fieldsToClean = ['nomarm']
                const cleanedResult = cleanResultFields(result, fieldsToClean)
                res.status(200).json(cleanedResult)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { listaArmazens }
