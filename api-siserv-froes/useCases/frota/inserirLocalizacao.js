import { executeQuery } from '../../config/database.js'
import { formatDateTimeFirebird } from '../../utils/formatDate.js'

async function inserirLocalizacao(req, res) {
    try {
        const {
            placa,
            latitude,
            longitude,
            datareg,
            dataposicao,
            cidade,
            uf,
            rua,
        } = req.body

        if (
            !placa ||
            !latitude ||
            !longitude ||
            !datareg ||
            !dataposicao ||
            !cidade ||
            !uf ||
            !rua
        ) {
            return res.status(200).send({
                error: true,
                message:
                    'Precisa informar a PLACA, LATITUDE, LONGITUDE, DATAREG, DATAPOSICAO, CIDADE, UF e RUA.',
            })
        }

        let ssql = ` INSERT INTO `
        ssql += ` tabfro_gps `

        ssql += ` ( `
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
        ssql += ` ) `

        ssql += ` VALUES `
        ssql += ` ( `
        ssql += ` (SELECT COALESCE(MAX(T1.nogps), 0)+1 FROM tabfro_gps T1), `
        ssql += ` '${placa}', `
        ssql += ` '${latitude}', `
        ssql += ` '${longitude}', `
        ssql += ` '${dataposicao}', `
        ssql += ` '${datareg}', `
        ssql += ` '${cidade}', `
        ssql += ` '${uf}', `
        ssql += ` '${rua}', `
        ssql += ` NULL, `
        ssql += ` NULL, `
        ssql += ` NULL `
        ssql += ` ) `

        ssql += ` RETURNING `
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

export { inserirLocalizacao }
