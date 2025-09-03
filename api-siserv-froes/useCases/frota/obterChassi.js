import { executeQuery } from '../../config/database.js'

async function obterChassi(req, res) {
    try {
        const placa = req.params.placa

        console.log(placa)

        if (!placa) {
            return res.status(400).json({
                error: true,
                message: 'Não foi informado uma placa para obter o chassi.',
            })
        }

        let ssql = ` SELECT `
        ssql += ` tabchassi.NOCHASSI, `
        ssql += ` tabchassi.DESCRICAO, `
        ssql += ` tabchassi.INATIVO, `
        ssql += ` tabchassi.USUARIO, `
        ssql += ` tabchassi.OMITIRA, `
        ssql += ` tabchassi.OMITIRB, `
        ssql += ` tabchassi.OMITIRC, `
        ssql += ` tabchassi.OMITIRD, `
        ssql += ` tabchassi.OMITIRE, `
        ssql += ` tabchassi.SUSPENSOA, `
        ssql += ` tabchassi.SUSPENSOB, `
        ssql += ` tabchassi.SUSPENSOC, `
        ssql += ` tabchassi.SUSPENSOD, `
        ssql += ` tabchassi.SUSPENSOE, `
        ssql += ` tabchassi.LETRAA, `
        ssql += ` tabchassi.LETRAB, `
        ssql += ` tabchassi.LETRAC, `
        ssql += ` tabchassi.LETRAD, `
        ssql += ` tabchassi.LETRAE, `
        ssql += ` tabchassi.AE_E, `
        ssql += ` tabchassi.AE_I, `
        ssql += ` tabchassi.AE_X, `
        ssql += ` tabchassi.AD_E, `
        ssql += ` tabchassi.AD_I, `
        ssql += ` tabchassi.AD_X, `
        ssql += ` tabchassi.BE_E, `
        ssql += ` tabchassi.BE_I, `
        ssql += ` tabchassi.BE_X, `
        ssql += ` tabchassi.BD_E, `
        ssql += ` tabchassi.BD_I, `
        ssql += ` tabchassi.BD_X, `
        ssql += ` tabchassi.CE_E, `
        ssql += ` tabchassi.CE_I, `
        ssql += ` tabchassi.CE_X, `
        ssql += ` tabchassi.CD_E, `
        ssql += ` tabchassi.CD_I, `
        ssql += ` tabchassi.CD_X, `
        ssql += ` tabchassi.DE_E, `
        ssql += ` tabchassi.DE_I, `
        ssql += ` tabchassi.DE_X, `
        ssql += ` tabchassi.DD_E, `
        ssql += ` tabchassi.DD_I, `
        ssql += ` tabchassi.DD_X, `
        ssql += ` tabchassi.EE_E, `
        ssql += ` tabchassi.EE_I, `
        ssql += ` tabchassi.EE_X, `
        ssql += ` tabchassi.ED_E, `
        ssql += ` tabchassi.ED_I, `
        ssql += ` tabchassi.ED_X, `
        ssql += ` tabchassi.Z1, `
        ssql += ` tabchassi.Z2, `
        ssql += ` tabchassi.NOCADCHASSI, `
        ssql += ` tabchassi.TIPOEIXOA, `
        ssql += ` tabchassi.TIPOEIXOB, `
        ssql += ` tabchassi.TIPOEIXOC, `
        ssql += ` tabchassi.TIPOEIXOD, `
        ssql += ` tabchassi.TIPOEIXOE `
        ssql += ` FROM tabchassi `
        ssql += ` JOIN tabtipcarr ON tabchassi.NOCHASSI = tabtipcarr.NOCHASSI `
        ssql += ` JOIN tabfro ON tabtipcarr.NOTIPCARR = tabfro.NOTIPCARR `
        ssql += ` WHERE tabfro.PLACA = '${placa}' `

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

export { obterChassi }
