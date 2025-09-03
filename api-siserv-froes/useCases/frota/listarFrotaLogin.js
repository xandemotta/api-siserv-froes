import { executeQuery } from '../../config/database.js'

async function listarFrotaLogin(req, res) {
    try {
        const { placa, cpfmot, data_ini, data_fin } = req.body

        let ssql = ` SELECT `
        ssql += `  tabfro_login_app.nologinapp, `
        ssql += `  tabfro_login_app.placa, `
        ssql += `  tabfro_login_app.cpfmot, `
        ssql += `  tabfro_login_app.tipo, `
        ssql += `  tabfro_login_app.datalogin `

        ssql += ` FROM `

        ssql += ` tabfro_login_app `

        // placa && !cpfmot && !data_ini && !data_fin
        //     ? (ssql += ` WHERE tabfro_login_app.placa = '${placa}' `)
        //     : ''
        // cpfmot && !placa && !data_ini && !data_fin
        //     ? (ssql += ` WHERE tabfro_login_app.cpfmot = '${cpfmot}' `)
        //     : ''

        // placa && cpfmot && !data_ini && !data_fin
        //     ? (ssql += ` WHERE tabfro_login_app.placa = '${placa}' AND tabfro_login_app.cpfmot = ${cpfmot} `)
        //     : ''

        // data_ini && data_fin && placa && !cpfmot
        //     ? (ssql += ` WHERE tabfro_login_app.placa = '${placa}' AND tabfro_login_app.datalogin >= '${data_ini}' AND tabfro_login_app.datalogin <= '${data_fin}' `)
        //     : ''

        // data_ini && data_fin && cpfmot && !placa
        //     ? (ssql += ` WHERE tabfro_login_app.cpfmot = '${cpfmot}' AND tabfro_login_app.datalogin >= '${data_ini}' AND tabfro_login_app.datalogin <= '${data_fin}' `)
        //     : ''

        // data_ini && data_fin && placa && cpfmot
        //     ? (ssql += ` WHERE tabfro_login_app.placa = '${placa}' tabfro_login_app.cpfmot = '${cpfmot}' AND tabfro_login_app.datalogin >= '${data_ini}' AND tabfro_login_app.datalogin <= '${data_fin}' `)
        //     : ''

        // data_ini && data_fin && !placa && !cpfmot
        //     ? (ssql += ` WHERE tabfro_login_app.datalogin >= '${data_ini}' AND tabfro_login_app.datalogin <= '${data_fin}' `)
        //     : ''

        if (placa || cpfmot || (data_ini && data_fin)) {
            ssql += ` WHERE`

            if (placa) {
                ssql += ` tabfro_login_app.placa = '${placa}'`
            }

            if (cpfmot) {
                ssql += placa ? ` AND` : ''
                ssql += ` tabfro_login_app.cpfmot = '${cpfmot}'`
            }

            if (data_ini && data_fin) {
                ssql += placa || cpfmot ? ` AND` : ''
                ssql += ` tabfro_login_app.datalogin >= '${data_ini}' AND tabfro_login_app.datalogin <= '${data_fin}'`
            }
        }

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                if (err.gdscode && err.gdscode === 335544466) {
                    return res.status(500).json({
                        error: true,
                        retorno_mm:
                            'Placa não cadastrada no sistema, solicitar cadastro!',
                        message: err,
                    })
                }
                return res.status(500).json(err)
            } else {
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { listarFrotaLogin }
