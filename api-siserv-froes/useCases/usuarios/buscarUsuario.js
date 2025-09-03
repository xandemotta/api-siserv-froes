import { executeQuery } from '../../config/database.js'

async function buscarUsuario(req, res) {
    try {
        const { cpf } = req.body

        let ssql = ` SELECT `
        ssql += ` USUARIO.nomusu, `
        ssql += ` USUARIO.usuariocad, `
        ssql += ` USUARIO.cpf, `
        ssql += ` USUARIO.tipo, `
        ssql += ` USUARIO.inativo, `
        ssql += ` USUARIO.noseparador `
        ssql += ` FROM USUARIO `
        ssql += ` WHERE (USUARIO.inativo IS NULL `
        ssql += ` OR USUARIO.inativo <> 'T') `
        cpf ? (ssql += ` AND USUARIO.cpf = '${cpf}' `) : (ssql += ` `)
        ssql += ` ORDER BY USUARIO.nomusu `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                return res.status(500).json(err)
            } else {
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        return res.sendStatus(500)
    }
}

export { buscarUsuario }
