import { executeQuery } from '../../config/database.js'
import { dateFirebird } from '../../utils/formatDate.js'
import { getField, hasField } from '../../utils/hasField.js'
import { urlJoin, urlSplit } from '../../utils/urlSplit.js'

async function inserirComprovante(req, res) {
    const { key, docNumber, documentType, url } = req.body

    if (!key) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado uma key. ' })
    }

    if (!docNumber) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um docNumber. ' })
    }

    if (!documentType) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado o tipo de documento. ' })
    }

    if (!url) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado uma url da imagem. ' })
    }

    let data = new Date()
    let dataAtual = await dateFirebird(data)

    try {
        let ssql = ` SELECT `
        if (typeof key === 'string') {
            switch (documentType) {
                case 'CTe':
                    ssql += ` tabctrc.nomovtra FROM tabctrc WHERE tabctrc.chavecte = '${key}' `
                    break
                case 'NFe':
                    ssql += ` tabmovtra_nf.nomovtra FROM tabmovtra_nf WHERE tabmovtra_nf.chavenfe = '${key}' `
                    break
                case 'Container':
                    ssql += ` tabminuta.nominuta FROM tabminuta WHERE tabminuta.nocontainner = '${key}' `
                    break
                default:
                    return res.status(400).send({
                        message:
                            'Não foi encontrado um registro com este tipo de documento.',
                        req: req.body,
                    })
            }
        } else if (typeof key === 'number') {
            switch (documentType) {
                case 'CTe':
                    ssql += ` first 1 tabctrc.nomovtra FROM tabctrc WHERE tabctrc.noctrc = ${key} `
                    break
                case 'NFe':
                    ssql += ` first 1 tabmovtra_nf.nomovtra FROM tabmovtra_nf WHERE tabmovtra_nf.nonf = '${key}' `
                    break
                case 'Pedido':
                    ssql += ` first 1 tabmovtra.nomovtra FROM tabmovtra WHERE tabmovtra.nomovtra = ${key} `
                    break
                default:
                    return res.status(400).send({
                        message:
                            'Não foi encontrado um registro com este tipo de documento.',
                        req: req.body,
                    })
            }
        } else {
            return res.status(400).send({
                message:
                    'Não foi encontrado um registro com este tipo de documento.',
                req: req.body,
            })
        }

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                res.status(500).json(err)
            } else {
                let pedido = hasField(result, 'nomovtra')
                    ? getField(result, 'nomovtra')
                    : null
                let minuta = hasField(result, 'nominuta')
                    ? getField(result, 'nominuta')
                    : null

                if (pedido == null && minuta == null) {
                    return res.status(400).send({
                        message:
                            'Não foi encontrado um registro com este tipo de documento.',
                        req: req.body,
                    })
                }

                if (pedido == undefined && minuta == undefined) {
                    return res.status(400).send({
                        message:
                            'Não foi encontrado um registro com este tipo de documento.',
                        req: req.body,
                    })
                }

                let ssql2 = ` INSERT INTO tabcomprovante `
                ssql2 += ` ( `
                ssql2 += ` tabcomprovante.nocomprovante, `
                ssql2 += ` tabcomprovante.nomovtra, `
                ssql2 += ` tabcomprovante.nominuta, `
                ssql2 += ` tabcomprovante.datareg, `
                ssql2 += ` tabcomprovante.dataalt, `
                ssql2 += ` tabcomprovante.nomearquivo, `
                ssql2 += ` tabcomprovante.localcompleto `
                ssql2 += ` ) `
                ssql2 += ` VALUES `
                ssql2 += ` ( `
                ssql2 += ` (SELECT COALESCE(MAX(T1.nocomprovante),0)+1 FROM tabcomprovante T1), `
                ssql2 += ` ${pedido}, `
                ssql2 += ` ${minuta}, `
                ssql2 += ` '${dataAtual}', `
                ssql2 += ` '${dataAtual}', `
                ssql2 += ` '${docNumber}', `
                ssql2 += ` CAST('${url}' AS VARCHAR(500) CHARACTER SET WIN1252) `
                ssql2 += ` ) `
                ssql2 += ` RETURNING tabcomprovante.nocomprovante, tabcomprovante.nomovtra, tabcomprovante.nominuta, tabcomprovante.datareg, tabcomprovante.dataalt, tabcomprovante.nomearquivo, tabcomprovante.localcompleto `

                executeQuery(ssql2, [], function (err2, result2) {
                    if (err2) {
                        return res.status(500).json(err2)
                    } else {
                        return res.status(200).json(result2)
                    }
                })
            }
        })
    } catch (error) {
        return res.sendStatus(500)
    }
}

export { inserirComprovante }
