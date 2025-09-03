import { executeQuery } from '../../config/database.js'
import { formatCnpj } from '../../utils/formatCNPJ.js'

async function gerencMovArmazem(req, res) {
    try {
        const { data_ini, data_fin, cnpj } = req.body
        let ssql = ` select `
        ssql += ` TABOS.NOOS, `
        ssql += ` TABOS.dataos, `
        ssql += ` TABOPOS.tipo, `
        ssql += ` TABCLI.NOMCLI, `
        ssql += ` TABOS.nonot, `
        ssql += ` TABOS.VOL, `
        ssql += ` TABOS.especie AS tipo_volume, `
        ssql += ` TABOS.confos AS conferente, `
        ssql += ` TABOS.TIPOCONT, `
        ssql += ` TABCLI.NOCLI, `
        ssql += ` TABOPOS.nomopos, `
        ssql += ` TABOS.containner, `
        ssql += ` TABOS.noosmov, `
        ssql += ` TABOS.noemp, `
        ssql += ` TABEMP.NFAEMP, `
        ssql += ` TABEMP.opt_simples, `
        ssql += ` tabos.noopos, `
        ssql += ` TABPRO.NOMPRO, `
        ssql += ` TABARM.NOMARM `
        ssql += ` from TABOS `
        ssql += ` inner join TABCLI on TABCLI.NOCLI = TABOS.NOCLI `
        ssql += ` inner join tabopos on TABOPOS.noopos = TABOS.noopos `
        ssql += ` inner join TABEMP on TABEMP.NOEMP = TABOS.NOEMP `
        ssql += ` inner join TABOS_PRO on TABOS_PRO.NOOS = TABOS.NOOS `
        ssql += ` inner join TABPRO on TABPRO.NOPRO = TABOS_PRO.NOPRO `
        ssql += ` inner join TABARM on TABARM.NOARM = TABOS_PRO.NOARM `
        ssql += ` where (TABOS.datamov >= '${data_ini}' or '${data_ini}' is null ) `
        ssql += ` and (TABOS.datamov <= '${data_fin}' or '${data_fin}' is null ) `
        cnpj
            ? (ssql += ` and tabcli.cgccli = '${formatCnpj(cnpj)}' `)
            : (ssql += ``)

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

export { gerencMovArmazem }
