import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function listaPallets(req, res) {
    const { noosmov } = req.query
    try {
        let ssql = ''
        ssql += ' SELECT '
        ssql += '   tabpallet.nopallet, '
        ssql += '   tabpallet.noosmov_ori, '
        ssql += '   tabpallet.noarm, '
        ssql += '   tabpallet.bloco, '
        ssql += '   tabpallet.linha, '
        ssql += '   tabpallet.nivel, '
        ssql += '   tabpallet.apto, '
        ssql += '   tabpallet.skupallet, '
        ssql += '   tabpallet.datavalidade, '
        ssql += '   tabpallet.lote, '
        ssql += '   tabpallet.misto, '
        ssql += '   tabpallet.container, '
        ssql += "   CAST(tabarm.nomarm AS varchar(50) character SET WIN1252)nomarm, "
        ssql += "   CAST(tabpallet.status AS varchar(1) character SET WIN1252)status, "
        ssql += "   CAST(tabpro.nompro AS varchar(500) character SET WIN1252)nompro "
        ssql += ' FROM TABPALLET '
        ssql += ' left outer join tabarm on tabarm.noarm = tabpallet.noarm '
        ssql += ' left outer join tabpro on tabpro.nopro = tabpallet.nopro '
        ssql += ' left outer join tabos_mov on tabos_mov.noosmov = tabpallet.noosmov_ori '
        ssql += ' left outer join tabos on tabos.noosmov = tabos_mov.noosmov '
        ssql += " WHERE TABPALLET.inativo = 'F' "
        ssql += " AND TABPALLET.status = 'P' "
        ssql += ' and tabos.noos > 0 '
        ssql += ' order by nopallet desc '


        console.log(ssql)

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                return res.status(500).json(err)
            } else {
                const fieldsToClean = ['nompro']
                const cleanedResult = cleanResultFields(result, fieldsToClean)
                return res.status(200).json(cleanedResult)
            }
        })
    } catch (error) {
        return res.sendStatus(500)
    }
}

export { listaPallets }
