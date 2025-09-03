import { executeQuery } from '../../config/database.js'

async function inserirFrotaLogin(req, res) {
    try {
        const { placa, tipo, cpfmot, datalogin } = req.body

        let ssql = ` INSERT INTO `
        ssql += ` tabfro_login_app `

        ssql += ` ( `
        ssql += `  tabfro_login_app.nologinapp, `
        ssql += `  tabfro_login_app.placa, `
        ssql += `  tabfro_login_app.cpfmot, `
        ssql += `  tabfro_login_app.tipo, `
        ssql += `  tabfro_login_app.datalogin `
        ssql += ` ) `

        ssql += ` VALUES `

        ssql += ` ( `
        ssql += `  (SELECT COALESCE(MAX(T1.nologinapp),0)+1 FROM tabfro_login_app T1), `
        placa ? (ssql += `  '${placa}', `) : (ssql += `  NULL, `)
        ssql += `  '${cpfmot}', `
        ssql += `  '${tipo}', `
        ssql += `  '${datalogin}' `
        ssql += ` ) `
        ssql += ` RETURNING `
        ssql += `  tabfro_login_app.nologinapp, `
        ssql += `  tabfro_login_app.placa, `
        ssql += `  tabfro_login_app.cpfmot, `
        ssql += `  tabfro_login_app.tipo, `
        ssql += `  tabfro_login_app.datalogin `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                if (err.gdscode && err.gdscode === 335544466) {
                    console.log(err, ssql)
                    return res.status(500).json({
                        error: true,
                        retorno_mm:
                            'Placa não cadastrada no sistema, solicitar cadastro!',
                        message: err,
                    })
                }
                console.log(err, ssql)
                return res.status(500).json(err)
            } else {
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { inserirFrotaLogin }
