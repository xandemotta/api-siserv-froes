import { executeQuery } from '../../config/database.js'
import { formatDateTimeFirebird } from '../../utils/formatDate.js'

async function listarLocalizacao(req, res) {
    const { placa } = req.body
    try {
        const date = new Date()
        const previousDate = new Date()

        previousDate.setDate(date.getDate() - 1)

        const dateBegin = formatDateTimeFirebird(previousDate)
        const dateEnd = formatDateTimeFirebird(date)

        let ssql = ` SELECT `

        ssql += ` tabfro_gps.NOGPS, `
        ssql += ` tabfro_gps.PLACA, `
        ssql += ` tabfro_gps.LATITUDE, `
        ssql += ` tabfro_gps.LONGITUDE, `
        ssql += ` tabfro_gps.DATAPOSICAO, `
        ssql += ` tabfro_gps.DATAREG, `
        ssql += ` tabfro_gps.CIDADE, `
        ssql += ` tabfro_gps.UF, `
        ssql += ` tabfro_gps.RUA, `
        ssql += ` tabfro_gps.ODOMETRO, `
        ssql += ` tabfro_gps.IDVEICULO, `
        ssql += ` tabfro_gps.IDPACOTE `

        ssql += ` FROM `
        ssql += ` tabfro_gps `
        ssql += ` WHERE `

        ssql += ` tabfro_gps.DATAPOSICAO `
        ssql += ` BETWEEN '${dateBegin}' AND '${dateEnd}' `
        placa ? (ssql += ` AND tabfro_gps.PLACA = '${placa}' `) : (ssql += ``)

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

export { listarLocalizacao }
