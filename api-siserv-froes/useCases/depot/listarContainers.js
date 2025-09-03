import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function listarContainers(req, res) {
    try {
        let ssql = ` select `
        ssql += ` tabcontainer.nocontainer, `
        ssql += ` tabcontainer.container, `
        ssql += ` tabcontainer.dataentrada, `
        ssql += ` TABTIPCONT.nomtipcont, `
        ssql += ` tabespeciecntr.nomespeciecntr, `
        ssql += ` tabarmdepot.noarmdepot, `
        ssql += ` tabcontainer.end_rua, `
        ssql += ` tabcontainer.end_bloco, `
        ssql += ` tabcontainer.end_nivel, `
        ssql += ` CAST(nomcli AS varchar(60) character SET WIN1252)nomcli `
        ssql += ` from tabcontainer `
        ssql += ` left outer join tabarmdepot on tabarmdepot.noarmdepot = tabcontainer.noarmdepot `
        ssql += ` left outer join TABTIPCONT on TABTIPCONT.NOTIPCONT = TABCONTAINER.notipcont `
        ssql += ` left outer join tabespeciecntr on tabespeciecntr.noespeciecntr = TABCONTAINER.noespeciecntr `
        ssql += ` left outer join tabcli on tabcli.nocli = tabcontainer.nocli `
        ssql += ` where tabcontainer.status = 'DI' `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                res.status(500).json(err)
            } else {
                const fieldsToClean = ['nomtipcont', 'nomespeciecntr', 'nomcli']
                const cleanedResult = cleanResultFields(result, fieldsToClean)
                res.status(200).json(cleanedResult)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { listarContainers }
