import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function listaPalletsTransferencia(req, res) {
    try {
        let ssql = ` SELECT `
        ssql += ` tabpallet.nopallet, `
        ssql += ` tabpallet.noosmov_ori, `
        ssql += ` tabpallet.noarm, `
        ssql += ` tabpallet.bloco, `
        ssql += ` tabpallet.linha, `
        ssql += ` tabpallet.nivel, `
        ssql += ` tabpallet.apto, `
        ssql += ` tabpallet.skupallet, `
        ssql += ` tabpallet.datavalidade, `
        ssql += ` tabpallet.lote, `
        ssql += ` tabpallet.container, `
        ssql += ` (SELECT FIRST 1 pallet_saldo.qtdeatual 
     FROM pallet_saldo(tabpallet.nopallet, null, null, null, null, null, null, null, null)) AS qtdeatual, `
        ssql += ` (SELECT FIRST 1 pallet_saldo.pesobrutoatual 
     FROM pallet_saldo(tabpallet.nopallet, null, null, null, null, null, null, null, null)) AS pesobrutoatual, `
        ssql += ` (SELECT FIRST 1 pallet_saldo.pesoliqatual 
     FROM pallet_saldo(tabpallet.nopallet, null, null, null, null, null, null, null, null)) AS pesoliquidoatual, `
        ssql += ` CAST(tabarm.nomarm AS varchar(50) character SET WIN1252)nomarm, `
        ssql += ` CAST(tabpallet.status AS varchar(1) character SET WIN1252)status, `
        ssql += ` CAST(tabpro.nompro AS varchar(500) character SET WIN1252)nompro `
        ssql += ` FROM TABPALLET `
        ssql += ` left outer join tabarm on tabarm.noarm = tabpallet.noarm `
        ssql += ` left outer join tabpro on tabpro.nopro = tabpallet.nopro `
        ssql += ` left outer join tabos_mov on tabos_mov.noosmov = tabpallet.noosmov_ori `
        ssql += ` left outer join tabos on tabos.noosmov = tabos_mov.noosmov `
        ssql += " WHERE TABPALLET.inativo = 'F' "
        // ssql += ` AND tabos_mov.status <> 'OG' `
        ssql += ` AND TABPALLET.status = 'T' `
        ssql += ' order by nopallet desc '

        executeQuery(ssql, [], function (err, result) {
            if (err) {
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

export { listaPalletsTransferencia }
