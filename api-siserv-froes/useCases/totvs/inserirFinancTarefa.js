import axios from 'axios'
import { formatDateTimeFirebird } from '../../utils/formatDate.js'
import { dbOptions } from '../../config/database.js'
import firebird from 'node-firebird'

export async function inserirFinancTarefa() {
    const usuario = 'rest'
    const senha = 'Rest@#2025'
    const operacao = 'INSERIR DOC'

    const date = new Date()
    const formattedDate = formatDateTimeFirebird(date)

    var logs = []

    try {
        console.log(
            `[${formattedDate}]: inserirFinancTarefaTOTVS: Executando...`
        )
        logs.push(`[${formattedDate}]: inserirFinancTarefaTOTVS: Executando...`)

        const docsResult = await buscarFinancIntegracao()

        if ((docsResult && docsResult?.error) || !docsResult) {
            console.log(
                `[${formattedDate}]: inserirFinancTarefaTOTVS: Falha ao obter documentos pelo banco de dados, verificar tabela INTEGR_DOCFISCAL.`
            )
            logs.push(
                `[${formattedDate}]: inserirFinancTarefaTOTVS: Falha ao obter documentos pelo banco de dados, verificar tabela INTEGR_DOCFISCAL.`
            )
            return
        }

        console.log(
            `[${formattedDate}]: inserirFinancTarefaTOTVS: Obtido ${docsResult.filter((doc) => doc != null).length
            } documentos.`
        )
        logs.push(
            `[${formattedDate}]: inserirFinancTarefaTOTVS: Obtido ${docsResult.filter((doc) => doc != null).length
            } documentos.`
        )

        const docsRequest = await Promise.all(
            docsResult.map(async (doc) => {
                try {
                    let emi_rec = new Date(doc.dataemi_rec)
                    let emi_pg = new Date(doc.dataemi_pg)
                    let dataemi_rec = emi_rec.toISOString().split('T')[0]
                    let dataemi_pg = emi_pg.toISOString().split('T')[0]

                    let vcto_rec = new Date(doc.datavcto_rec)
                    let vcto_pg = new Date(doc.datavcto_pg)
                    let datavcto_rec = vcto_rec.toISOString().split('T')[0]
                    let datavcto_pg = vcto_pg.toISOString().split('T')[0]

                    var request = {
                        usuario,
                        senha,
                        tipo: doc.tipo, //Necessário apenas para atualizar banco de dados
                        nopg: doc.nopg, //Necessário apenas para atualizar banco de dados
                        norec: doc.norec, //Necessário apenas para atualizar banco de dados
                        notac: doc.notac, //Necessário para tratamento de erro
                        fatura: doc.norec
                            ? doc.nofat?.toString()
                            : doc.notac?.toString(),
                        date: doc.norec ? dataemi_rec : dataemi_pg,
                        datevenc: doc.norec ? datavcto_rec : datavcto_pg,
                        valor: doc.norec ? doc.vlrrec : doc.vlrpg,
                        inss: doc.nopg ? doc.vlrinss : null,
                        sest: doc.nopg ? doc.vlrssenat : null,
                        hist: doc.norec ? doc.processo : null,
                        nome: doc.nopg ? doc.nome_pg : doc.norec ? doc.nome_rec : null,
                        end: doc.nopg ? doc.end_pg : doc.norec ? doc.end_rec : null,
                        bairro: doc.nopg ? doc.bairro_pg : doc.norec ? doc.bairro_rec : null,
                        estado: doc.nopg ? doc.estado_pg : doc.norec ? doc.estado_rec : null,
                        cep: doc.nopg ? doc.cep_pg : doc.norec ? doc.cep_rec : null,
                        cod_mun: doc.nopg ? doc.cod_mun_pg : doc.norec ? doc.cod_mun_rec : null
                    }

                    doc.norec
                        ? (request['doccli'] = doc.doccli
                            .replace(/\D/g, '')
                            .trim()) // A receber
                        : (request['docfor'] = doc.docfor
                            .replace(/\D/g, '')
                            .trim()) // A pagar

                    console.log(request)

                    let sentResult
                    let insertBeforeDeleteResult

                    if (doc.norec && !request?.fatura) {
                        let result = {
                            retorno_integradora: 'Sem fatura',
                        }
                        return {
                            request,
                            result,
                        }
                    }

                    if (doc.nopg && !request?.notac) {
                        let result = {
                            retorno_integradora: 'Sem contrato',
                        }
                        return {
                            request,
                            result,
                        }
                    }

                    if (doc.norec && doc.tipo == 'INCLUSAO') {
                        sentResult = await axios.post(
                            'https://api-mm-totvs-h3zt.onrender.com/totvs/fatura/inserir',
                            request
                        )
                    }

                    if (doc.norec && doc.tipo == 'CANCELADO') {
                        const getResult = await axios.post(
                            'https://api-mm-totvs-h3zt.onrender.com/totvs/fatura/consultar',
                            request
                        )

                        if (!getResult?.data?.retorno_integradora.found) {
                            insertBeforeDeleteResult = await axios.post(
                                'https://api-mm-totvs-h3zt.onrender.com/totvs/fatura/inserir',
                                request
                            )
                        }

                        sentResult = await axios.post(
                            'https://api-mm-totvs-h3zt.onrender.com/totvs/fatura/deletar',
                            request
                        )
                    }

                    if (doc.nopg && doc.tipo == 'INCLUSAO') {
                        sentResult = await axios.post(
                            'https://api-mm-totvs-h3zt.onrender.com/totvs/pagar/inserir',
                            request
                        )
                    }

                    if (doc.nopg && doc.tipo == 'CANCELADO') {
                        const getResult = await axios.post(
                            'https://api-mm-totvs-h3zt.onrender.com/totvs/pagar/consultar',
                            request
                        )

                        if (!getResult?.data?.retorno_integradora.found) {
                            console.log(
                                'At doc.nopg CANCELADO: not found, continuing...'
                            )
                            sentResult = {
                                data: {
                                    retorno_integradora: 'Sucesso'
                                }
                            }
                            // insertBeforeDeleteResult = await axios.post(
                            //     'https://api-mm-totvs-h3zt.onrender.com/totvs/pagar/inserir',
                            //     request
                            // )

                            // if (insertBeforeDeleteResult?.data) {
                            //     console.log('At doc.nopg CANCELADO: inserted!')
                            //     console.log(insertBeforeDeleteResult)
                            //     console.log('At doc.nopg CANCELADO: deleting...')
                            //     sentResult = await axios.post(
                            //         'https://api-mm-totvs-h3zt.onrender.com/totvs/pagar/deletar',
                            //         request
                            //     )
                            //     console.log('at doc.nopg CANCELADO: deleted!')
                            //     console.log(sentResult)
                            // }
                        }
                    }

                    const result = sentResult?.data
                    const resultBeforeDelete = insertBeforeDeleteResult?.data

                    console.log(result)

                    return {
                        request,
                        result,
                        resultBeforeDelete,
                    }
                } catch (error) {
                    console.log(error)
                    return null
                }
            })
        )

        console.log(
            `[${formattedDate}]: inserirFinancTarefaTOTVS: Enviado ${docsRequest.filter((doc) => doc != null).length
            } de ${docsResult.filter((doc) => doc != null).length
            } documentos obtidos.`
        )
        logs.push(
            `[${formattedDate}]: inserirFinancTarefaTOTVS: Enviado ${docsRequest.filter((doc) => doc != null).length
            } de ${docsResult.filter((doc) => doc != null).length
            } documentos obtidos.`
        )

        const updateIntegrFinancResult = await Promise.all(
            docsRequest.map(async (doc) => {
                try {
                    console.log(JSON.stringify(doc, null, 2))

                    const message = doc.result?.retorno_integradora?.message
                    const returnIntegr = doc.result?.retorno_integradora
                    const hasMessage =
                        doc.result?.retorno_integradora?.message ?? false
                    const hasReturn = doc.result?.retorno_integradora ?? false

                    const docResult = hasMessage
                        ? message
                        : hasReturn
                            ? returnIntegr
                            : null

                    const updateResult = await atualizarIntegrFinanc(
                        doc.request?.nopg,
                        doc.request?.norec,
                        doc.request?.tipo,
                        docResult
                    )

                    if (!updateResult) {
                        return null
                    }

                    return updateResult
                } catch (error) {
                    console.log(error)
                    return null
                }
            })
        )

        console.log(
            `[${formattedDate}]: inserirFinancTarefaTOTVS: Atualizado ${updateIntegrFinancResult.filter((doc) => doc != null).length
            } no banco de dados de ${docsRequest.filter((doc) => doc != null).length
            } documentos enviados.`
        )
        logs.push(
            `[${formattedDate}]: inserirFinancTarefaTOTVS: Atualizasdo ${updateIntegrFinancResult.filter((doc) => doc != null).length
            } no banco de dados de ${docsRequest.filter((doc) => doc != null).length
            } documentos enviados.`
        )
    } catch (error) {
        console.log(
            `[${formattedDate}]: inserirFinancTarefaTOTVS: Falha interna na API ao buscar e inserir docs financeiros para integracao.`,
            error.toString()
        )
        return {
            error: true,
            error_message: error.toString(),
            retorno_mm:
                'Falha interna na API ao buscar e inserir docs financeiros para integracao.',
        }
    }
}

async function buscarFinancIntegracao() {
    let ssql = ` select first 1 `
    ssql += ` INTEGR_FINANC.GEN_INTEGRFINANC, `
    ssql += ` INTEGR_FINANC.TIPO, `
    ssql += ` INTEGR_FINANC.DATALOG, `
    ssql += ` INTEGR_FINANC.USUARIO, `
    ssql += ` INTEGR_FINANC.INTEGR_DATA, INTEGR_FINANC.INTEGR_RETORNO, INTEGR_FINANC.NOREC, INTEGR_FINANC.NOPARCREC, `
    ssql += ` INTEGR_FINANC.NOPG, `
    ssql += ` INTEGR_FINANC.NOPARCPG, `

    ssql += ` tabpg.notac, `
    ssql += ` tabpg.vlrpg, `
    ssql += ` tabcli_tac.vlrinss, `
    ssql += ` tabcli_tac.vlrssenat, `
    ssql += ` tabpg.dataemi as dataemi_pg, `
    ssql += ` tabpg.datavcto as datavcto_pg, `
    ssql += ` pgcli.cgccli as docfor, `
    ssql += ` pgcli.nomcli as nome_pg, `
    ssql += ` pgcli.endcli as end_pg, `
    ssql += ` pgcli.baicli as bairro_pg, `
    ssql += ` pgcid.ufcid as estado_pg, `
    ssql += ` pgcli.cepcli as cep_pg, `
    ssql += ` pgcid.nocid_ibge as cod_mun_pg, `

    ssql += ` tabrec.valor as vlrrec, `
    ssql += ` tabrec.dataemi as dataemi_rec, `
    ssql += ` tabrec.datavcto as datavcto_rec, `
    ssql += ` reccli.cgccli as doccli, `
    ssql += ` reccli.nomcli as nome_rec, `
    ssql += ` reccli.endcli as end_rec, `
    ssql += ` reccli.baicli as bairro_rec, `
    ssql += ` reccid.ufcid as estado_rec, `
    ssql += ` reccli.cepcli as cep_rec, `
    ssql += ` reccid.nocid_ibge as cod_mun_rec, `
    ssql += ` tabrec.processo, `

    ssql += ` tabfat.nofat `

    ssql += ` from INTEGR_FINANC `
    ssql += ` left outer join tabpg on tabpg.nopg = integr_financ.nopg `
    ssql += ` left outer join tabrec on tabrec.norec = integr_financ.norec `
    ssql += ` left outer join tabcli pgcli on pgcli.nocli = tabpg.nocli `
    ssql += ` left outer join tabcid pgcid on pgcid.nocid = pgcli.nocid `
    ssql += ` left outer join tabcli reccli on reccli.nocli = tabrec.nocli `
    ssql += ` left outer join tabcid reccid on reccid.nocid = reccli.nocid `
    ssql += ` left outer join tabfat on tabfat.norec = integr_financ.norec `
    ssql += ` LEFT OUTER JOIN tabcli_tac ON tabcli_tac.nopg = INTEGR_FINANC.nopg `
    ssql += ` where integr_financ.INTEGR_RETORNO is null `
    // ssql += ` ORDER BY integr_docfiscal.DATALOG DESC `

    return new Promise(async (resolve, reject) => {
        try {
            await executeQueryAsync(ssql, [], async function (err, result) {
                if (err) {
                    reject({
                        error: true,
                        error_message: err.toString(),
                    })
                } else {
                    resolve(result)
                }
            })
        } catch (error) {
            reject({
                error: true,
                error_message: error,
            })
        }
    })
}

async function atualizarIntegrFinanc(nopg, norec, tipo, retorno_integradora) {
    const date = new Date()
    const formattedDate = formatDateTimeFirebird(date)
    try {
        function updateRec(norec) {
            let ssql = ` UPDATE integr_financ SET `
            retorno_integradora
                ? (ssql += ` integr_financ.INTEGR_RETORNO = '${retorno_integradora?.normalize("NFD").replace(/[\u0300-\u036f]/g, '')}', `)
                : ``
            ssql += ` integr_financ.INTEGR_DATA = '${formattedDate}' `

            ssql += ` WHERE integr_financ.NOREC = ${norec} `
            ssql += ` AND integr_financ.TIPO = '${tipo}' `
            ssql += ` RETURNING `
            ssql += ` integr_financ.NOREC, `
            ssql += ` integr_financ.TIPO, `
            ssql += ` integr_financ.INTEGR_DATA, `
            ssql += ` integr_financ.INTEGR_RETORNO `
            return ssql
        }

        function updatePag(nopg) {
            let ssql = ` UPDATE integr_financ SET `
            ssql += ` integr_financ.INTEGR_DATA = '${formattedDate}', `
            ssql += ` integr_financ.INTEGR_RETORNO = '${retorno_integradora?.normalize("NFD").replace(/[\u0300-\u036f]/g, '')}' `
            ssql += ` WHERE integr_financ.NOPG = ${nopg} `
            ssql += ` AND integr_financ.TIPO = '${tipo}' `
            ssql += ` RETURNING `
            ssql += ` integr_financ.NOPG, `
            ssql += ` integr_financ.TIPO, `
            ssql += ` integr_financ.INTEGR_DATA, `
            ssql += ` integr_financ.INTEGR_RETORNO `
            return ssql
        }

        let docssql

        if (norec) {
            docssql = updateRec(norec)
        } else if (nopg) {
            docssql = updatePag(nopg)
        } else {
            return new Promise((resolve, reject) => {
                console.log({
                    error: true,
                    retorno_mm: `Não foi possivel ATUALIZAR a tabela integr_financ. ${JSON.stringify(
                        { norec, nopg, tipo, retorno_integradora },
                        null,
                        2
                    )}`,
                })
                reject({
                    error: true,
                    retorno_mm: `Não foi possivel ATUALIZAR a tabela integr_financ. ${JSON.stringify(
                        { norec, nopg, tipo, retorno_integradora },
                        null,
                        2
                    )}`,
                })
            })
        }

        const result = await new Promise(async (resolve, reject) => {
            try {
                await executeQueryAsync(docssql, [], function (err, result) {
                    if (err) {
                        console.log(docssql)
                        console.log({
                            error: true,
                            error_message: err.toString(),
                        })
                        reject({
                            error: true,
                            error_message: err.toString(),
                        })
                    } else {
                        resolve(result)
                    }
                })
            } catch (error) {
                console.log({
                    error: true,
                    error_message: error,
                })
                reject({
                    error: true,
                    error_message: error,
                })
            }
        })

        return result
    } catch (error) {
        console.log({
            error: true,
            error_message: error.toString(),
            retorno_mm:
                'Falha interna na API ao atualizar documentos no banco de dados.',
        })
        return {
            error: true,
            error_message: error.toString(),
            retorno_mm:
                'Falha interna na API ao atualizar documentos no banco de dados.',
        }
    }
}

function executeQueryAsync(ssql, params, callback) {
    return new Promise((resolve, reject) => {
        firebird.attach(dbOptions, function (err, db) {
            if (err) {
                return reject(callback(err, []))
            }

            db.query(ssql, params, function (err, result) {
                db.detach()

                if (err) {
                    console.log({ err })
                    return reject(callback(err, []))
                } else {
                    return resolve(callback(undefined, result))
                }
            })
        })
    })
}
