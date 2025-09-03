import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function listarItensEtapa(req, res) {
    try {
        const { noviagem } = req.body

        let ssql = ` select `
        ssql += ` TABVIAGEM_ETAPA.noviagem, `
        ssql += ` TABMOVTRA.nomovtra, `
        ssql += ` TABVIAGEM_ETAPA.item, `
        ssql += ` TABVIAGEM_ETAPA.sequencia, `
        ssql += ` TABVIAGEM_ETAPA.noetapa, `
        ssql += ` TABVIAGEM_ETAPA.app_situacao, `
        ssql += ` TABVIAGEM_ETAPA.processocliente, `
        ssql += ` TABVIAGEM_ETAPA.docfiscal, `
        ssql += ` TABVIAGEM_ETAPA.cancelar, `
        ssql += ` TABVIAGEM_ETAPA.cancelar_motivo, `
        ssql += ` TABVIAGEM_ETAPA.reentrega, `
        ssql += ` TABVIAGEM_ETAPA.reentrega_motivo, `
        ssql += ` TABETAPA.padraocoleta, `
        ssql += ` TABETAPA.padraoestufagem , `
        ssql += ` TABETAPA.padraoentrega, `
        ssql += ` TABETAPA.padraoretorno, `
        // ssql += ` TABVIAGEM_ETAPA.cancelar_data, ` Marcelo precisa ajustar o campo pra DATE
        ssql += ` cast(TABETAPA.nometapa as varchar(50) character set win1252)nometapa , `
        ssql += ` nocli.nomcli || ', ' || cid.nomcid destino, `
        ssql += ` nocli.endcli || ', ' || nocli.nrocli || ', ' || nocli.comcli || ', ' || nocli.baicli endereco, `
        ssql += ` nocli.cepcli cep, `
        ssql += ` nocli.latitude, `
        ssql += ` nocli.longitude, `
        ssql += ` TABMINUTA.nominuta, `
        ssql += ` TABMINUTA.nocontainner, `
        ssql += ` TABMOVTRA.notipfre, `
        ssql += ` TABVIAGEM_ETAPA.datareg, `
        ssql += ` tabmovtra.dataagend, `
        ssql += ` tabmovtra.horaagend, `
        ssql += ` tabmovtra.datavazio, `
        ssql += ` tabmovtra.datademurge,  `
        ssql += ` tabmovtra.datacoletaimp, `
        ssql += ` tabmovtra.datacoletavazio, `
        ssql += ` CAST(
        (SELECT LIST(nonf, ', ') 
         FROM tabmovtra_nf 
         WHERE tabmovtra_nf.nomovtra = TABVIAGEM_ETAPA.nomovtra
        ) AS VARCHAR(1024)
    ) AS lista_nf, `
        ssql += ` CAST((SELECT LIST(noctrc, ', ') FROM tabctrc WHERE tabctrc.nomovtra = tabmovtra.nomovtra) AS VARCHAR(1024)) AS lista_cte, `
        ssql += ` CAST((SELECT LIST(tabmdfe.numero, ', ') FROM tabmdfe_item inner join tabmdfe on tabmdfe.nomdfe = tabmdfe_item.nomdfe WHERE tabmdfe_item.nomovtra = tabmovtra.nomovtra) AS VARCHAR(1024)) AS lista_mdfe `
        ssql += ` from TABVIAGEM_ETAPA `
        ssql += ` left outer join TABVIAGEM_ETAPA_PEDIDO on TABVIAGEM_ETAPA_PEDIDO.noviagem = tabviagem_etapa.noviagem and TABVIAGEM_ETAPA_PEDIDO.item = tabviagem_etapa.item `
        ssql += ` left outer join TABVIAGEM on TABVIAGEM.noviagem = TABVIAGEM_ETAPA.noviagem `
        ssql += ` left outer join TABMOVTRA on TABMOVTRA.nomovtra = TABVIAGEM_ETAPA_PEDIDO.nomovtra `

        ssql += ` left outer join tabcli nocli on nocli.nocli = tabviagem_etapa.nocli `
        ssql += ` left outer join tabcid cid on cid.nocid = nocli.nocid `
        ssql += ` inner join tabetapa on tabetapa.noetapa = TABVIAGEM_ETAPA.noetapa `
        ssql += ` LEFT OUTER join tabminuta on tabminuta.nomovtra = TABVIAGEM_ETAPA_PEDIDO.nomovtra `

        ssql += ` where TABVIAGEM_ETAPA.noviagem = ${noviagem} `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                console.log(ssql, err)
                res.status(500).json(err)
            } else {
                const fieldsToClean = ['processocliente', 'destino', 'endereco']
                const cleanedResult = cleanResultFields(result, fieldsToClean)
                return res.status(200).json(cleanedResult)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { listarItensEtapa }
