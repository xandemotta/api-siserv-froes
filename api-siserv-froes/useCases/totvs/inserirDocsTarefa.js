import axios from 'axios'
import { formatDateTimeFirebird } from '../../utils/formatDate.js'
import { dbOptions } from '../../config/database.js'
import firebird from 'node-firebird'

export async function inserirDocsTarefa() {
    const usuario = 'rest'
    const senha = 'Rest@#2025'
    const operacao = 'INSERIR DOC'

    const date = new Date()
    const formattedDate = formatDateTimeFirebird(date)

    var logs = []

    try {
        console.log(`[${formattedDate}]: inserirDocsTarefaTOTVS: Executando...`)
        logs.push(`[${formattedDate}]: inserirDocsTarefaTOTVS: Executando...`)

        const docsResult = await buscarDocIntegracao()

        if ((docsResult && docsResult?.error) || !docsResult) {
            console.log(
                `[${formattedDate}]: inserirDocsTarefaTOTVS: Falha ao obter documentos pelo banco de dados, verificar tabela INTEGR_DOCFISCAL.`
            )
            logs.push(
                `[${formattedDate}]: inserirDocsTarefaTOTVS: Falha ao obter documentos pelo banco de dados, verificar tabela INTEGR_DOCFISCAL.`
            )
            return
        }

        console.log(
            `[${formattedDate}]: inserirDocsTarefaTOTVS: Obtido ${
                docsResult.filter((doc) => doc != null).length
            } documentos.`
        )
        logs.push(
            `[${formattedDate}]: inserirDocsTarefaTOTVS: Obtido ${
                docsResult.filter((doc) => doc != null).length
            } documentos.`
        )

        console.log(
            `[${formattedDate}]: inserirDocsTarefaTOTVS: Buscando os detalhes de ${
                docsResult.filter((doc) => doc != null).length
            } documentos.`
        )
        logs.push(
            `[${formattedDate}]: inserirDocsTarefaTOTVS: Buscando os detalhes de ${
                docsResult.filter((doc) => doc != null).length
            } documentos.`
        )

        const docsDetailsResult = await Promise.all(
            docsResult.map(async (doc) => {
                const { nodoc, nocob, tipodocfiscal, noemp } = doc

                console.log(JSON.stringify(doc, null, 2))
                try {
                    var result = await buscarDoc(
                        nodoc,
                        nocob,
                        tipodocfiscal,
                        noemp
                    )

                    var docfiscal = result[0]
                    docfiscal.tipodocfiscal = doc.tipodocfiscal
                    docfiscal.tipo = doc.tipo

                    console.log(JSON.stringify(docfiscal, null, 2))

                    return docfiscal
                } catch (error) {
                    console.log(error)
                    return
                }
            })
        )

        console.log(
            `[${formattedDate}]: inserirDocsTarefaTOTVS: Obtido os detalhes de ${
                docsDetailsResult.filter((doc) => doc != null).length
            } documentos.`
        )
        logs.push(
            `[${formattedDate}]: inserirDocsTarefaTOTVS: Obtido os detalhes de ${
                docsDetailsResult.filter((doc) => doc != null).length
            } documentos.`
        )

        const insertAllResult = await Promise.all(
            docsDetailsResult.map(async (doc) => {
                const {
                    tipodocfiscal,
                    tipo,
                    noctrc,
                    noemp,
                    serie,
                    chavecte,
                    nonfse,
                    dataemi,
                    doccli,
                    vlrfre,
                    vlrseg,
                    vlrped,
                    vlrgris,
                    vlrout,
                    vlrfre_bruto,
                    icmsvlr,
                    icmsali,
                    pis_aliq,
                    pis_vlr,
                    cofins_aliq,
                    cofins_vlr,
                    csll_aliq,
                    csll_vlr,
                    irrf_aliq,
                    irrf_vlr,
                    nocfo,
                    nocob,
                    vlr,
                    vlrliquido,
                    vlriss,
                    aliqiss,
                } = doc

                // const seguro_carga =
                //     vlrseg > 0
                //         ? {
                //               code: '000002',
                //               desc: 'SEGURO DA CARGA',
                //               qtd: 1,
                //               value: vlrseg,
                //               cfop: nocfo.replace(/[.\-]/g, '').slice(0, -3),
                //               tax: [
                //                   {
                //                       name: 'ICMS',
                //                       aliq: icmsali ?? 0,
                //                       base: 0,
                //                       value: icmsvlr ?? 0,
                //                   },
                //                   {
                //                       name: 'PIS',
                //                       aliq: pis_aliq ?? 0,
                //                       base: 0,
                //                       value: pis_vlr ?? 0,
                //                   },
                //                   {
                //                       name: 'COF',
                //                       aliq: cofins_aliq ?? 0,
                //                       base: 0,
                //                       value: cofins_vlr ?? 0,
                //                   },
                //                   {
                //                       name: 'CSLL',
                //                       aliq: csll_aliq ?? 0,
                //                       base: 0,
                //                       value: csll_vlr ?? 0,
                //                   },
                //                   {
                //                       name: 'ISS',
                //                       aliq: aliqiss ?? 0,
                //                       base: 0,
                //                       value: vlriss ?? 0,
                //                   },
                //               ],
                //           }
                //         : null

                const vlrfre_somado =
                    vlrfre + vlrout + vlrseg + vlrped + vlrgris

                const docRequest = {
                    usuario,
                    senha,
                    operacao,
                    noemp,
                    tipodocfiscal,
                    tipo: tipodocfiscal === 'CTe' ? 'CTE' : 'NFS',
                    docnumber:
                        tipodocfiscal === 'CTe'
                            ? noctrc.toString()
                            : nocob.toString(),
                    serie: serie.toString(),
                    key: tipodocfiscal === 'CTe' ? chavecte : nonfse.toString(),
                    date: dataemi,
                    doccli: doccli.replace(/\D/g, ''),
                    details: [
                        {
                            code: '000001',
                            desc: 'VALOR FRETE',
                            qtd: 1,
                            value:
                                tipodocfiscal === 'CTe'
                                    ? vlrfre_somado
                                    : vlrliquido,
                            cfop: nocfo.replace(/[.\-]/g, '').slice(0, -3),
                            tax: [
                                {
                                    name: 'ICMS',
                                    aliq: icmsali ?? 0,
                                    base: 0,
                                    value: icmsvlr ?? 0,
                                },
                                {
                                    name: 'PIS',
                                    aliq: pis_aliq ?? 0,
                                    base: 0,
                                    value: pis_vlr ?? 0,
                                },
                                {
                                    name: 'COF',
                                    aliq: cofins_aliq ?? 0,
                                    base: 0,
                                    value: cofins_vlr ?? 0,
                                },
                                {
                                    name: 'CSLL',
                                    aliq: csll_aliq ?? 0,
                                    base: 0,
                                    value: csll_vlr ?? 0,
                                },
                                {
                                    name: 'ISS',
                                    aliq: aliqiss ?? 0,
                                    base: 0,
                                    value: vlriss ?? 0,
                                },
                            ],
                        },
                    ],
                    tax: [
                        {
                            name: 'ICMS',
                            aliq: icmsali ?? 0,
                            base: 0,
                            value: icmsvlr ?? 0,
                        },
                    ],
                    valsum: tipodocfiscal === 'CTe' ? vlrfre_bruto : vlr,
                    valbol: tipodocfiscal === 'CTe' ? vlrfre : vlrliquido,
                }

                // seguro_carga ? docRequest.details.push(seguro_carga) : ''

                console.log(JSON.stringify(docRequest, null, 2))

                let docSentResult

                try {
                    if (tipo == 'INCLUSAO') {
                        docSentResult = await axios.post(
                            'https://api-mm-totvs-h3zt.onrender.com/totvs/doc/inserir',
                            docRequest
                        )
                    } else if (tipo == 'CANCELADO') {
                        const getResult = await axios.post(
                            'https://api-mm-totvs-h3zt.onrender.com/totvs/doc/consultar',
                            docRequest
                        )

                        if (!getResult.data?.retorno_integradora?.found) {
                            console.log(
                                'Documento não está no banco de dados da TOTVS, enviando antes de cancelar'
                            )

                            const sentResult = await axios.post(
                                'https://api-mm-totvs-h3zt.onrender.com/totvs/doc/inserir',
                                docRequest
                            )

                            if (!sentResult) {
                                console.log(
                                    'at sent before delete error: ',
                                    `no return ${tipo}: `,
                                    `nodoc: ${docRequest.docnumber}, tipodocfiscal: ${docRequest.tipodocfiscal}, key: ${docRequest.key}`
                                )
                                return null
                            }

                            if (
                                !sentResult ||
                                !sentResult.data?.retorno_integradora ||
                                sentResult.data?.retorno_integradora !=
                                    'Sucesso'
                            ) {
                                console.log(
                                    'at sent before delete error: ',
                                    'no retorno_integradora INCLUSAO: ',
                                    `nodoc: ${docRequest.docnumber}, tipodocfiscal: ${tipodocfiscal}, key: ${docRequest.key}`
                                )
                                return null
                            }
                        }

                        docSentResult = await axios.post(
                            'https://api-mm-totvs-h3zt.onrender.com/totvs/doc/deletar',
                            docRequest
                        )
                    }
                } catch (error) {
                    console.log('at sent error: ', error.toString())
                    return null
                }

                if (!docSentResult) {
                    console.log(
                        `no return ${tipo}: `,
                        `nodoc: ${docRequest.docnumber}, tipodocfiscal: ${tipodocfiscal}, key: ${docRequest.key}`
                    )
                    return null
                }

                if (
                    tipo == 'CANCELADO' &&
                    !docSentResult.data?.retorno_integradora &&
                    !docSentResult.data?.retorno_integradora?.result
                ) {
                    console.log(
                        'no retorno_integradora  CANCELADO',
                        `nodoc: ${docRequest.docnumber}, tipodocfiscal: ${tipodocfiscal}, key: ${docRequest.key}`
                    )
                    return null
                }

                if (
                    tipo == 'INCLUSAO' &&
                    !docSentResult.data?.retorno_integradora &&
                    !docSentResult.data?.retorno_integradora?.result
                ) {
                    console.log(
                        'no retorno_integradora INCLUSAO: ',
                        `nodoc: ${docRequest.docnumber}, tipodocfiscal: ${tipodocfiscal}, key: ${docRequest.key}`
                    )
                    return null
                }

                const docSentResultData = docSentResult.data

                return {
                    ...docRequest,
                    docnumber: docRequest.docnumber,
                    tipo: doc.tipo, // tipo volta a ser INCLUSAO ou CANCELADO em vez de tipo de doc fiscal, isso é feito só pra se adequar a exigencia da API TOTVS na hora do envio da requisição
                    ...docSentResultData,
                }
            })
        )

        console.log(
            `[${formattedDate}]: inserirDocsTarefaTOTVS: Enviado ${
                insertAllResult.filter((doc) => doc != null).length
            } de ${
                docsDetailsResult.filter((doc) => doc != null).length
            } documentos obtidos.`
        )
        logs.push(
            `[${formattedDate}]: inserirDocsTarefaTOTVS: Enviado ${
                insertAllResult.filter((doc) => doc != null).length
            } de ${
                docsDetailsResult.filter((doc) => doc != null).length
            } documentos obtidos.`
        )

        const updateIntegrResult = await Promise.all(
            insertAllResult.map(async (insert) => {
                try {
                    if (!insert || !insert.docnumber) {
                        return null
                    }
                    console.log(JSON.stringify(insert, null, 2))
                    const updateResult = await atualizarDoc(
                        parseInt(insert.docnumber),
                        insert.serie,
                        insert.noemp,
                        insert.tipo,
                        insert.tipodocfiscal,
                        insert.retorno_integradora == 'Sucesso'
                            ? insert.retorno_integradora
                            : null
                    )

                    if (!updateResult || !updateResult.nodoc) {
                        return null
                    }

                    return updateResult
                } catch (error) {
                    console.log('at update: ', error.toString())
                    return null
                }
            })
        )

        console.log(
            `[${formattedDate}]: inserirDocsTarefaTOTVS: Atualizado ${
                updateIntegrResult.filter((doc) => doc != null).length
            } no banco de dados de ${
                insertAllResult.filter((doc) => doc != null).length
            } documentos enviados.`
        )
        logs.push(
            `[${formattedDate}]: inserirDocsTarefaTOTVS: Atualizasdo ${
                updateIntegrResult.filter((doc) => doc != null).length
            } no banco de dados de ${
                insertAllResult.filter((doc) => doc != null).length
            } documentos enviados.`
        )

        // console.log(JSON.stringify(docsDetailsResult, null, 2))

        // console.log(JSON.stringify(docsResult, null, 2))

        // console.log(JSON.stringify(insertAllResult, null, 2))

        console.log(JSON.stringify(updateIntegrResult, null, 2))
    } catch (error) {
        console.log(
            `[${formattedDate}]: inserirDocsTarefaTOTVS: Falha interna na API ao buscar e inserir documentos para integracao.`,
            error.toString()
        )
        return {
            error: true,
            error_message: error.toString(),
            retorno_mm:
                'Falha interna na API ao buscar e inserir documentos para integracao.',
        }
    }
}

async function buscarDocIntegracao() {
    let ssql = ` SELECT first 1 `
    ssql += ` integr_docfiscal.GEN_INTEGRDOCFISCAL, `
    ssql += ` integr_docfiscal.TIPO, `
    ssql += ` integr_docfiscal.DATALOG, `
    ssql += ` integr_docfiscal.USUARIO, `
    ssql += ` integr_docfiscal.TIPODOCFISCAL, `
    ssql += ` integr_docfiscal.NOFRE, `
    ssql += ` integr_docfiscal.NODOC, `
    ssql += ` integr_docfiscal.INTEGR_DATA, `
    ssql += ` integr_docfiscal.INTEGR_RETORNO, `
    ssql += ` integr_docfiscal.NOCOB, `
    ssql += ` integr_docfiscal.TIPOCOB, `
    ssql += ` integr_docfiscal.NOEMP, `
    ssql += ` integr_docfiscal.TIPONFS `
    ssql += ` FROM integr_docfiscal `
    ssql += ` WHERE (integr_docfiscal.INTEGR_DATA IS NULL OR integr_docfiscal.INTEGR_RETORNO IS NULL)`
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

async function buscarDoc(nodoc, nocob, tipodocfiscal, noemp) {
    try {
        function getCTeDetails(nodoc, noemp) {
            let ssql = ` SELECT `
            ssql += ` TABCTRC.noctrc,  `
            ssql += ` TABCTRC.serie,  `
            ssql += ` TABCTRC.noemp,  `
            ssql += ` TABCTRC.chavecte,  `
            ssql += ` TABCTRC.dataemi, `
            ssql += ` (select tomadorcte.cgccli from tomadorcte(tabctrc.noctrc, tabctrc.noemp, tabctrc.serie))doccli, `
            ssql += ` tabctrc.vlrfre,  `
            ssql += ` tabctrc.vlrfre_bruto,  `
            ssql += ` tabctrc.vlrseg,  `
            ssql += ` tabctrc.vlrped,  `
            ssql += ` tabctrc.vlrgris, `
            ssql += ` tabctrc.vlrout,  `
            ssql += ` tabctrc.icmsvlr,  `
            ssql += ` tabctrc.icmsali, `
            ssql += ` tabctrc.pis_aliq,  `
            ssql += ` tabctrc.pis_vlr,  `
            ssql += ` tabctrc.cofins_aliq,  `
            ssql += ` tabctrc.cofins_vlr,  `
            ssql += ` tabctrc.csll_aliq,  `
            ssql += ` tabctrc.csll_vlr, `
            ssql += ` tabctrc.irrf_aliq,  `
            ssql += ` tabctrc.irrf_vlr,  `
            ssql += ` tabctrc.nocfo `
            ssql += ` from tabctrc `
            ssql += ` where tabctrc.noctrc = ${nodoc} `
            ssql += ` and tabctrc.noemp = ${noemp} `

            return ssql
        }

        function getNFSeDetails(nocob, noemp) {
            let ssql = ` select `
            ssql += ` tabcob.nocob,  `
            ssql += ` tabcob.nonfse,  `
            ssql += ` tabcob.serie,  `
            ssql += ` tabcob.noemp,  `
            ssql += ` tabmovtra.nocfo, `
            ssql += ` tabmovtra.vlrseg, `
            ssql += ` tabcob.dataemi, `
            ssql += ` tabcli.cgccli doccli, `
            ssql += ` tabcob.vlrliquido,  `
            ssql += ` tabcob.vlr,  `
            ssql += ` tabcob.vlriss,  `
            ssql += ` tabcob.aliqiss, `
            ssql += ` tabcob.pis_aliq,  `
            ssql += ` tabcob.pis_vlr,  `
            ssql += ` tabcob.cofins_aliq,  `
            ssql += ` tabcob.cofins_vlr,  `
            ssql += ` tabcob.csll_aliq,  `
            ssql += ` tabcob.csll_vlr, `
            ssql += ` tabcob.irrf_aliq,  `
            ssql += ` tabcob.irrf_vlr `
            ssql += ` from tabcob `
            ssql += ` inner join tabcli on tabcli.nocli = tabcob.nocli `
            ssql += ` inner join tabcob_pro on tabcob_pro.nocob = tabcob.nocob `
            ssql += ` inner join tabmovtra on tabmovtra.nomovtra = tabcob_pro.nomovtra `
            ssql += ` where tabcob.nocob = ${nocob} `
            ssql += ` and tabcob.noemp = ${noemp} `

            return ssql
        }

        let docssql

        if (tipodocfiscal == 'CTe') {
            docssql = getCTeDetails(nodoc, noemp)
        } else if (tipodocfiscal == 'NFSe') {
            docssql = getNFSeDetails(nocob, noemp)
        } else {
            return new Promise((resolve, reject) => {
                reject({
                    error: true,
                    retorno_mm: `Não foi possivel obter os campos de número dos documentos. ${JSON.stringify(
                        { nodoc, tipodocfiscal, noemp },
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

        return result
    } catch (error) {
        return {
            error: true,
            error_message: error.toString(),
            retorno_mm:
                'Falha interna na API ao buscar documentos no banco de dados.',
        }
    }
}

async function atualizarDoc(
    nodoc,
    serie,
    noemp,
    tipo,
    tipodocfiscal,
    retorno_integradora
) {
    const date = new Date()
    const formattedDate = formatDateTimeFirebird(date)
    try {
        function updateCTe(nodoc, serie, noemp, tipo, tipodocfiscal) {
            let ssql = ` UPDATE integr_docfiscal SET `
            ssql += ` integr_docfiscal.INTEGR_DATA = '${formattedDate}', `
            ssql += ` integr_docfiscal.INTEGR_RETORNO = '${retorno_integradora}' `
            ssql += ` WHERE integr_docfiscal.NODOC = ${nodoc} `
            ssql += ` AND integr_docfiscal.NOEMP = ${noemp} `
            // ssql += ` AND integr_docfiscal.SERIE = ${serie} `
            ssql += ` AND integr_docfiscal.TIPODOCFISCAL = '${tipodocfiscal}' `
            ssql += ` AND integr_docfiscal.TIPO = '${tipo}' `
            ssql += ` AND integr_docfiscal.datalog = (SELECT MAX(datalog) FROM integr_docfiscal WHERE integr_docfiscal.NODOC = ${nodoc} AND integr_docfiscal.NOEMP = ${noemp} AND integr_docfiscal.TIPODOCFISCAL = '${tipodocfiscal}'   AND integr_docfiscal.TIPO = '${tipo}') `
            ssql += ` RETURNING `
            ssql += ` integr_docfiscal.NODOC, `
            // ssql += ` integr_docfiscal.SERIE, `
            ssql += ` integr_docfiscal.NOEMP, `
            ssql += ` integr_docfiscal.TIPO, `
            ssql += ` integr_docfiscal.TIPODOCFISCAL, `
            ssql += ` integr_docfiscal.INTEGR_DATA, `
            ssql += ` integr_docfiscal.INTEGR_RETORNO `
            return ssql
        }

        function updateNFSe(nodoc, serie, noemp, tipo, tipodocfiscal) {
            let ssql = ` UPDATE integr_docfiscal SET `
            ssql += ` integr_docfiscal.INTEGR_DATA = '${formattedDate}', `
            ssql += ` integr_docfiscal.INTEGR_RETORNO = '${retorno_integradora}' `
            ssql += ` WHERE integr_docfiscal.NOCOB = ${nodoc} `
            ssql += ` AND integr_docfiscal.NOEMP = ${noemp} `
            // ssql += ` AND integr_docfiscal.SERIE = ${serie} `
            ssql += ` AND integr_docfiscal.TIPODOCFISCAL = '${tipodocfiscal}' `
            ssql += ` AND integr_docfiscal.TIPO = '${tipo}' `
            ssql += ` AND integr_docfiscal.datalog = (SELECT MAX(datalog) FROM integr_docfiscal WHERE integr_docfiscal.NOCOB = ${nodoc} AND integr_docfiscal.NOEMP = ${noemp} AND integr_docfiscal.TIPODOCFISCAL = '${tipodocfiscal}'   AND integr_docfiscal.TIPO = '${tipo}') `
            ssql += ` RETURNING `
            ssql += ` integr_docfiscal.NODOC, `
            ssql += ` integr_docfiscal.NOCOB, `
            // ssql += ` integr_docfiscal.SERIE, `
            ssql += ` integr_docfiscal.NOEMP, `
            ssql += ` integr_docfiscal.TIPO, `
            ssql += ` integr_docfiscal.TIPODOCFISCAL, `
            ssql += ` integr_docfiscal.INTEGR_DATA, `
            ssql += ` integr_docfiscal.INTEGR_RETORNO `
            return ssql
        }

        let docssql

        if (tipodocfiscal == 'CTe') {
            docssql = updateCTe(nodoc, serie, noemp, tipo, tipodocfiscal)
        } else if (tipodocfiscal == 'NFSe') {
            docssql = updateNFSe(nodoc, serie, noemp, tipo, tipodocfiscal)
        } else {
            return new Promise((resolve, reject) => {
                console.log({
                    error: true,
                    retorno_mm: `Não foi possivel ATUALIZAR a tabela INTEGR_DOCFISCAL. ${JSON.stringify(
                        { nodoc, tipodocfiscal, noemp },
                        null,
                        2
                    )}`,
                })
                reject({
                    error: true,
                    retorno_mm: `Não foi possivel ATUALIZAR a tabela INTEGR_DOCFISCAL. ${JSON.stringify(
                        { nodoc, tipodocfiscal, noemp },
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
