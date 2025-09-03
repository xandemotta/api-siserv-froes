import {
    executeQuery,
    executeSequentialQueries,
} from '../../config/database.js'
import axios from 'axios'
import { formatDateTimeFirebird } from '../../utils/formatDate.js'
import firebird from 'node-firebird'
import { dbOptions } from '../../config/database.js'

async function obterPosicoesSascarTarefa() {
    const date = new Date()
    const previousDate = new Date()

    previousDate.setDate(date.getDate() - 1)

    const dateBegin = formatDateTimeFirebird(previousDate)
    const dateEnd = formatDateTimeFirebird(date)
    try {
        console.log(`[${dateEnd}]: /obterPosicoesSascar: executando...`)
        const credentials = await fetchCredentials()

        if (credentials.error) {
            console.log(
                `[${dateEnd}]: /obterPosicoesSascar: erro ao obter credenciais ${JSON.stringify(
                    credentials
                )}`
            )
            return
        }

        console.log(
            `[${dateEnd}]: /obterPosicoesSascar: credenciais encontradas.`
        )

        const vehicles = await fetchVehicles(credentials)

        if (vehicles.error) {
            console.log(
                `[${dateEnd}]: /obterPosicoesSascar: erro ao obter veiculos ${JSON.stringify(
                    vehicles
                )}`
            )
            return
        }

        console.log(`[${dateEnd}]: /obterPosicoesSascar: veiculos encontrados.`)

        const posicoesAPIResult = await fetchAllVehicleData(
            vehicles,
            credentials.usuario,
            credentials.senha,
            dateBegin,
            dateEnd
        )

        if (!posicoesAPIResult || posicoesAPIResult.length === 0) {
            console.log(
                `[${dateEnd}]: /obterPosicoesSascar: erro ao obter posicoes da api-mm-sascar ${JSON.stringify(
                    vehicles
                )}`
            )
            return
        }

        console.log(
            `[${dateEnd}]: /obterPosicoesSascar: resposta da api-mm-sascar com sucesso.`
        )

        const queries = posicoesAPIResult.map((posicao, index) => ({
            sql: insertPosicoesSql(posicao, index + 1),
            params: [],
            posicao,
        }))

        console.log(
            `[${dateEnd}]: /obterPosicoesSascar: obteve comandos sql para inserção.`
        )

        const novasPosicoes = await Promise.all(
            queries.map(async (query) => {
                try {
                    const result = await executeQueryAsync(
                        query.sql,
                        [],
                        function (err, result) {
                            if (err) {
                                return {
                                    placa: query.posicao.placa,
                                    idveiculo: query.posicao.idVeiculo,
                                    error: true,
                                    error_message: err.toString(),
                                    error_sql: query.sql,
                                }
                            } else {
                                return { ...result, error: false }
                            }
                        }
                    )
                    return result
                } catch (err) {
                    return {
                        placa: query.posicao.placa,
                        idveiculo: query.posicao.idVeiculo,
                        error: true,
                        error_message: err.toString(),
                        error_sql: query.sql,
                    }
                }
            })
        )

        const success = novasPosicoes.filter((posicao) => !posicao.error)
        const errors = novasPosicoes.filter((posicao) => posicao.error)

        console.log(
            `[${dateEnd}]: /obterPosicoesSascar: inseriu com sucesso ${success.length} veiculos de ${queries.length}. Falhou ${errors.length} registros.`
        )

        return { success, errors }
        // res.status(200).json(novasPosicoes)
    } catch (error) {
        return {
            error: true,
            error_message: error.toString(),
            message: 'Falha ao obter posicoes dos veiculos.',
        }
    }
}

const fetchCredentials = async () => {
    let ssql = ` select first 1 `
    ssql += ` TABEMP_INTEGR.NOINTEGRADOR, `
    ssql += ` TABEMP_INTEGR.USUARIO, `
    ssql += ` TABEMP_INTEGR.SENHA, `
    ssql += ` TABEMP_INTEGR.TOKEN, `
    ssql += ` TABEMP_INTEGR.URL `
    ssql += ` from `
    ssql += ` TABEMP_INTEGR `
    ssql += ` inner join TABINTEGRADOR on TABINTEGRADOR.NOINTEGRADOR = TABEMP_INTEGR.NOINTEGRADOR and TABINTEGRADOR.SASCAR = 'T' `
    ssql += ` order by TABEMP_INTEGR.ITEM `

    return new Promise(async (resolve, reject) => {
        await executeQueryAsync(ssql, [], function (err, result) {
            if (err) {
                reject({
                    error: true,
                    message:
                        'Não foi encontrado as credenciais na TABEMP_INTEGR.',
                })
            } else {
                resolve(result[0])
            }
        })
    })
}

const fetchVehicles = async (credentials) => {
    let ssql = ` SELECT `
    ssql += ` tabfro_integracao.idveiculo, `
    ssql += ` tabfro_integracao.placa, `
    ssql += ` tabfro_integracao.nointegrador `
    ssql += ` FROM tabfro_integracao `
    ssql += ` WHERE tabfro_integracao.nointegrador = ${credentials.nointegrador} `

    return new Promise(async (resolve, reject) => {
        await executeQueryAsync(ssql, [], function (err, result) {
            if (err) {
                reject({
                    error: true,
                    error_message: err.toString(),
                    error_sql: ssql,
                })
            } else {
                resolve(result)
            }
        })
    })
}

const fetchAllVehicleData = (data, usuario, senha, dateBegin, dateEnd) => {
    return new Promise(async (resolve, reject) => {
        const result = await Promise.all(
            data.map((veiculo) =>
                fetchVehicleData(
                    veiculo,
                    usuario,
                    senha,
                    dateBegin,
                    dateEnd
                ).catch((error) => {
                    return {
                        idVeiculo: veiculo.idveiculo,
                        error: true,
                        message: error.message || error.toString(),
                    }
                })
            )
        )

        const posicoesResultFiltered = result.filter(
            (posicao) => !posicao.error
        )
        resolve(posicoesResultFiltered)
    })
}

const fetchVehicleData = (veiculo, usuario, senha, dateBegin, dateEnd) => {
    return new Promise(async (resolve, reject) => {
        try {
            let response = await axios.post(
                'http://mmsoftwares.ddns.net:6000/obterPacotePosicaoMotoristaHistorico',
                {
                    usuario: usuario,
                    senha: senha,
                    idVeiculo: veiculo.idveiculo,
                    dataFinal: dateEnd,
                    dataInicio: dateBegin,
                }
            )

            let posicoes = response?.data.return
            let posicao = posicoes[posicoes.length - 1]
            resolve({ placa: veiculo.placa, ...posicao })
        } catch (error) {
            reject({
                placa: veiculo.placa,
                idVeiculo: veiculo.idveiculo,
                error: true,
                message: error.message || error.toString(),
            })
        }
    })
}

function selectTabfroGPSPK() {
    let ssql = ` SELECT `
    ssql += ` COALESCE(MAX(T1.nogps),0)+1 nogps `
    ssql += ` FROM tabfro_gps T1 `
    return ssql
}

function insertPosicoesSql(posicao, index) {
    let ssql3 = ` INSERT INTO tabfro_gps(`
    ssql3 += ` tabfro_gps.nogps, `
    ssql3 += ` tabfro_gps.placa, `
    ssql3 += ` tabfro_gps.latitude, `
    ssql3 += ` tabfro_gps.longitude, `
    ssql3 += ` tabfro_gps.dataposicao, `
    ssql3 += ` tabfro_gps.datareg, `
    ssql3 += ` tabfro_gps.cidade, `
    ssql3 += ` tabfro_gps.uf, `
    ssql3 += ` tabfro_gps.rua, `
    ssql3 += ` tabfro_gps.odometro, `
    ssql3 += ` tabfro_gps.idveiculo, `
    ssql3 += ` tabfro_gps.idpacote `
    ssql3 += ` ) `
    ssql3 += ` VALUES ( `
    // ssql3 += ` ${nogps}, `
    ssql3 += ` (SELECT COALESCE(MAX(T1.nogps), 0)+${index} nogps FROM tabfro_gps T1), `
    ssql3 += ` '${posicao.placa}', `
    ssql3 += ` '${posicao.latitude}', `
    ssql3 += ` '${posicao.longitude}', `
    ssql3 += ` '${formatDateTimeFirebird(new Date(posicao.dataPosicao))}', `
    ssql3 += ` '${formatDateTimeFirebird(new Date())}', `
    ssql3 += ` '${posicao.cidade}', `
    ssql3 += ` '${posicao.uf}', `
    ssql3 += ` '${posicao.rua}', `
    ssql3 += ` ${posicao.odometro}, `
    ssql3 += ` '${posicao.idVeiculo}', `
    ssql3 += ` ${posicao.idPacote} `
    ssql3 += ` ) `
    ssql3 += ` RETURNING `
    ssql3 += ` tabfro_gps.placa, `
    ssql3 += ` tabfro_gps.idveiculo, `
    ssql3 += ` tabfro_gps.idpacote, `
    ssql3 += ` tabfro_gps.latitude, `
    ssql3 += ` tabfro_gps.longitude `

    return ssql3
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

export { obterPosicoesSascarTarefa }
