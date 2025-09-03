import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function listarViagens(req, res) {
    try {
        const {
            noviagem,
            cpf_motorista,
            motorista,
            status_viagem,
            app_situacao,
        } = req.body

        const data_fin = new Date().toISOString().split('T')[0]
        const data = new Date()
        data.setMonth(data.getMonth() - 2)
        const data_ini = data.toISOString().split('T')[0]

        if (app_situacao == null && status_viagem != null) {
            return res.status(400).send({
                message:
                    'Obrigatorio informar app_situacao se filtrar apenas por status_viagem.',
            })
        }

        if (app_situacao != null && status_viagem == null) {
            return res.status(400).send({
                message:
                    'Obrigatorio informar status_viagem se filtrar apenas por app_situacao.',
            })
        }

        let ssql = ` select `

        ssql += ` TABVIAGEM.NOVIAGEM, `
        ssql += ` tabemp.nfaemp, `

        ssql += ` case TABVIAGEM.APP_SITUACAO `
        ssql += ` when 0 then 'Pendente' `
        ssql += ` when 1 then 'Aceito' `
        ssql += ` when 2 then 'Em Viagem' `
        ssql += ` when 3 then 'Concluido' `
        ssql += ` when 4 then 'Recusado' `
        ssql += ` when 5 then 'Cancelado' `
        ssql += ` when 6 then 'Em Analise' `
        ssql += ` else '' `
        ssql += ` end as STATUSVIAGEM, `

        ssql += ` TABVIAGEM.DATA,  `
        ssql += ` TABVIAGEM.PLACACAV,  `
        ssql += ` TABVIAGEM.PLACACAR,  `
        ssql += ` TABVIAGEM.PLACACAR2, `
        ssql += ` TABVIAGEM.KMPERCORRER,  `
        ssql += ` MOT.NOMCLI as NOMMOT,  `
        ssql += ` MOT.cgccli as cpfmot, `
        ssql += ` SUM(TABMOVTRA_NF.PESOBR) as PESO_CARGA,  `
        ssql += ` TABMOVTRA_NF.ESP as ESPECIE, `
        ssql += ` TABMOVTRA_NF.PROD as PROD_PRED,  `
        ssql += ` TABMOVTRA.VLRMOT as VLR_MOT,  `
        ssql += ` APP_SITUACAO, `

        ssql += ` COALESCE(NOCLICOL.ENDCLI, '') || COALESCE(', Nº ' || NOCLICOL.NROCLI, '') || COALESCE(', ' || NOCLICOL.COMCLI, '') as END_COLETA, `
        ssql += ` COALESCE(NOCLIENT.ENDCLI, '') || COALESCE(', Nº ' || NOCLIENT.NROCLI, '') || COALESCE(', ' || NOCLIENT.COMCLI, '') as END_ENTREGA, `

        ssql += ` TOM.NOCLI as NOCLI_TOM,  `
        ssql += ` TOM.NOMCLI as NOMCLI_TOM,  `
        ssql += ` CONTR.NOMCLI as NOMCLI_CONTR,  `
        ssql += ` ORI.NOMCID as NOMCID_ORI, `
        ssql += ` ORI.UFCID as UFCID_ORI,  `
        ssql += ` DEST.NOMCID as NOMCID_DEST,  `
        ssql += ` DEST.UFCID as UFCID_DEST,  `
        ssql += ` TIPCAR.NOMTIPCARR as TIPO_REBOQUE, `
        ssql += ` TIPCAR2.NOMTIPCARR as TIPO_REBOQUE2,  `
        ssql += ` LIST(TABCTRC.NOCTRC, '-') as LIST_CTRC,  `
        ssql += ` TABTIPCARGA.CNTR as CONTROLE_CNTR, `
        ssql += ` AGEND.NOMCLI as LOCAL_AGEND,  `
        ssql += ` TABMOVTRA.DATAAGEND,  `
        ssql += ` TABMOVTRA.HORAAGEND,  `
        ssql += ` VAZIO.NOMCLI as LOCAL_VAZIO, `
        ssql += ` TABMOVTRA.DATAVAZIO,  `
        ssql += ` TABMOVTRA.DATACOLETAVAZIO,  `
        ssql += ` TABMOVTRA.DATADEMURGE `

        ssql += ` from TABVIAGEM `

        ssql += ` left outer join TABEMP on TABEMP.noemp = TABVIAGEM.noemp `
        ssql += ` left outer join TABMOVTRA on TABMOVTRA.NOVIAGEM = TABVIAGEM.NOVIAGEM `
        ssql += ` left outer join PEDIDO_ROTA(TABMOVTRA.NOMOVTRA) on PEDIDO_ROTA.NOCIDCOL = TABVIAGEM.NOCIDORI `
        ssql += ` left outer join TABCLI MOT on MOT.NOCLI = TABVIAGEM.NOMOT `
        ssql += ` left outer join TABCLI PROP on PROP.NOCLI = TABVIAGEM.NOPROP `
        ssql += ` left outer join TABMOVTRA_NF on TABMOVTRA_NF.NOMOVTRA = TABMOVTRA.NOMOVTRA `
        ssql += ` left outer join TABCTRC on TABCTRC.NOMOVTRA = TABMOVTRA.NOMOVTRA `
        ssql += ` left outer join TABCLI TOM on TOM.NOCLI = TABMOVTRA.NOCLI `
        ssql += ` left outer join TABCLI CONTR on CONTR.NOCLI = TABMOVTRA.NOCLI_CONTR `
        ssql += ` left outer join TABCLI NOCLICOL on NOCLICOL.NOCLI = TABMOVTRA.NOTERM_COL `
        ssql += ` left outer join TABCLI NOCLIENT on NOCLIENT.NOCLI = TABMOVTRA.NOTERM_DEST `
        ssql += ` left outer join TABCID ORI on ORI.NOCID = TABVIAGEM.NOCIDORI `
        ssql += ` left outer join TABCID DEST on DEST.NOCID = TABVIAGEM.NOCIDDEST `
        ssql += ` left outer join TABFRO CAR on CAR.PLACA = TABVIAGEM.PLACACAR `
        ssql += ` left outer join TABFRO CAR2 on CAR2.PLACA = TABVIAGEM.PLACACAR2 `
        ssql += ` left outer join TABTIPCARR TIPCAR on TIPCAR.NOTIPCARR = CAR.NOTIPCARR `
        ssql += ` left outer join TABTIPCARR TIPCAR2 on TIPCAR2.NOTIPCARR = CAR2.NOTIPCARR `
        ssql += ` left outer join TABTIPCARGA on TABTIPCARGA.NOTIPCARGA = TABMOVTRA.NOTIPCARGA `
        ssql += ` left outer join TABCLI AGEND on AGEND.NOCLI = TABMOVTRA.NOCLI_AGEND `
        ssql += ` left outer join TABCLI VAZIO on VAZIO.NOCLI = TABMOVTRA.NOTERM_VAZIO `

        ssql += ` where TABVIAGEM.NOVIAGEM > 0 `

        cpf_motorista ? (ssql += ` and mot.cgccli = '${cpf_motorista}' `) : ''
        motorista ? (ssql += ` and mot.nomcli like '%${motorista}%' `) : ''
        status_viagem
            ? (ssql += ` and painellogistico.statusviagem =  '${status_viagem}' `)
            : ''
        app_situacao ? (ssql += ` and app_situacao =  ${app_situacao} `) : ''
        noviagem ? (ssql += ` and tabviagem.noviagem = ${noviagem} `) : ''

        ssql += ` and tabviagem.data between '${data_ini}' and '${data_fin}' `

        ssql += ` and (TABVIAGEM.CANCELAR = 'F' or TABVIAGEM.CANCELAR is null) `

        ssql += ` group by  `
        ssql += ` TABVIAGEM.NOVIAGEM,  `
        ssql += ` TABEMP.nfaemp, `
        ssql += ` TABVIAGEM.DATA,  `
        ssql += ` TABVIAGEM.PLACACAV,  `
        ssql += ` TABVIAGEM.PLACACAR,  `
        ssql += ` TABVIAGEM.PLACACAR2, `
        ssql += ` TABVIAGEM.KMPERCORRER,  `
        ssql += ` MOT.cgccli, `
        ssql += ` MOT.NOMCLI,  `
        ssql += ` TABMOVTRA_NF.ESP,  `
        ssql += ` TABMOVTRA_NF.PROD,  `
        ssql += ` TABMOVTRA.VLRMOT,  `
        ssql += ` APP_SITUACAO,  `
        ssql += ` NOCLICOL.ENDCLI,  `
        ssql += ` NOCLICOL.NROCLI,  `
        ssql += ` NOCLICOL.COMCLI,  `
        ssql += ` NOCLIENT.ENDCLI,  `
        ssql += ` NOCLIENT.NROCLI,  `
        ssql += ` NOCLIENT.COMCLI,  `
        ssql += ` TOM.NOCLI,  `
        ssql += ` TOM.NOMCLI,  `
        ssql += ` CONTR.NOMCLI,  `
        ssql += ` ORI.NOMCID,  `
        ssql += ` ORI.UFCID,  `
        ssql += ` DEST.NOMCID,  `
        ssql += ` DEST.UFCID,  `
        ssql += ` TIPCAR.NOMTIPCARR,  `
        ssql += ` TIPCAR2.NOMTIPCARR,  `
        ssql += ` TABTIPCARGA.CNTR,  `
        ssql += ` AGEND.NOMCLI,  `
        ssql += ` TABMOVTRA.DATAAGEND,  `
        ssql += ` TABMOVTRA.HORAAGEND,  `
        ssql += ` VAZIO.NOMCLI,  `
        ssql += ` TABMOVTRA.DATAVAZIO,  `
        ssql += ` TABMOVTRA.DATACOLETAVAZIO,  `
        ssql += ` TABMOVTRA.DATADEMURGE `
        ssql += ` order by TABVIAGEM.NOVIAGEM desc; `

        console.log(ssql)

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                console.log(ssql, err)
                res.status(500).json(err)
            } else {
                const fieldsToClean = [
                    'statusviagem',
                    'prod_ped',
                    'nommot',
                    'cpfmot',
                    'especie',
                    'end_coleta',
                    'end_entrega',
                    'nomcli_tom',
                    'nomcli_contr',
                    'nomcid_ori',
                    'ufcid_ori',
                    'nomcid_dest',
                    'ufcid_dest',
                    'tipo_reboque',
                    'tipo_reboque2',
                    'local_agend',
                    'local_vazio',
                ]
                const cleanedResult = cleanResultFields(result, fieldsToClean)
                return res.status(200).json(cleanedResult)
            }
        })
    } catch (error) {
        console.log(error)
        res.sendStatus(500)
    }
}

export { listarViagens }
