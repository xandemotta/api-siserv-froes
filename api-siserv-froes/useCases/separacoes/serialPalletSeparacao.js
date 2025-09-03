import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function serialPalletSeparacao(req, res) {
    const { nopallet } = req.body

    if (!nopallet) {
        res.status(400).json({
            error: true,
            message: 'Precisa informar um NOPALLET.',
        })
    }

    try {
        let ssql = ' select '
        ssql += ` TABSERIAL.*, tabos_pro.noos, tabos_pro.item itemos, tabpro.nompro, tabos_mov_serial.pesotara `
        ssql += ` from TABSERIAL `
        ssql += ` INNER JOIN TABPRO ON TABPRO.NOPRO = tabserial.NOPRO `
        ssql += ` inner join tabos_mov_serial on tabserial.noserial = tabos_mov_serial.noserial `
        ssql += ` inner join tabos_pro on tabos_pro.noosmov = tabos_mov_serial.noosmov `
        ssql += `                     and tabos_pro.noosmov_item = tabos_mov_serial.item `
        ssql += ` left outer join tabpallet on tabpallet.nopallet = tabserial.nopallet `
        ssql += ` where TABSERIAL.nopallet = ${nopallet} `
        ssql += `   and (tabpallet.misto = 'F' or tabpallet.misto is null) `
        ssql += `   and (tabserial.utilizado = 'F' or tabserial.utilizado is null) `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                console.log(ssql, err)
                res.status(500).json(err)
            } else {
                const fieldsToClean = ['nompro']
                const cleanedResult = cleanResultFields(result, fieldsToClean)
                res.status(200).json(cleanedResult)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { serialPalletSeparacao }
