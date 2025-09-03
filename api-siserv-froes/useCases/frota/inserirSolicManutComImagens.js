import { executeQuery } from '../../config/database.js'
import firebird from 'node-firebird'
import { formatCpf } from '../../utils/formatCPF.js'
import { dbOptions } from '../../config/database.js'

async function inserirSolicManutComImagens(req, res) {
    try {
        const { placa, descricao, risco, cpfmot, datareg, imagens } = req.body

        if (!placa) {
            return res
                .status(400)
                .send({ message: 'É necessário informar uma placa.' })
        }

        if (!descricao) {
            return res
                .status(400)
                .send({ message: 'É necessário informar uma descrição.' })
        }

        if (!risco) {
            return res
                .status(400)
                .send({ message: 'É necessário informar um grau de risco.' })
        }

        if (!cpfmot || cpfmot == undefined) {
            return res
                .status(400)
                .send({ message: 'É necessário informar um CPF.' })
        }

        let ssql = ` SELECT `
        ssql += ` tabfro.placa `
        ssql += ` FROM `
        ssql += ` tabfro `
        ssql += ` WHERE placa = '${placa}' `

        function solicManutQuery() {
            let ssql2 = ` INSERT INTO tabsolicmanut `
            ssql2 += ` ( `
            ssql2 += ` tabsolicmanut.nosolicmanut, `
            ssql2 += ` tabsolicmanut.datareg, `
            ssql2 += ` tabsolicmanut.dataalt, `
            ssql2 += ` tabsolicmanut.placa, `
            ssql2 += ` tabsolicmanut.descricao, `
            ssql2 += ` tabsolicmanut.risco, `
            ssql2 += ` tabsolicmanut.cpfmot, `
            ssql2 += ` tabsolicmanut.nomot, `
            ssql2 += ` tabsolicmanut.codigotransacao, `
            ssql2 += ` tabsolicmanut.dataemi `
            ssql2 += ` ) `
            ssql2 += ` VALUES `
            ssql2 += ` ( `
            ssql2 += ` (SELECT COALESCE(MAX(T1.nosolicmanut),0)+1 FROM tabsolicmanut T1), `
            ssql2 += ` '${datareg}', `
            ssql2 += ` '${datareg}', `
            ssql2 += ` '${placa}', `
            ssql2 += ` '${descricao}', `
            ssql2 += ` '${risco}', `
            ssql2 += ` '${cpfmot}', `
            ssql2 += ` (SELECT nocli FROM tabcli WHERE cgccli = '${formatCpf(
                cpfmot
            )}'), `
            ssql2 += ` NULL, `
            ssql2 += ` NULL `
            ssql2 += ` ) `
            ssql2 += ` RETURNING `
            ssql2 += ` tabsolicmanut.nosolicmanut, `
            ssql2 += ` tabsolicmanut.placa, `
            ssql2 += ` tabsolicmanut.descricao, `
            ssql2 += ` tabsolicmanut.risco, `
            ssql2 += ` tabsolicmanut.cpfmot, `
            ssql2 += ` tabsolicmanut.nomot, `
            ssql2 += ` tabsolicmanut.datareg `

            return ssql2
        }

        function solicManutImagesQuery(imagem) {
            let ssql = ` INSERT INTO tabsolicmanut_imagem `
            ssql += ` ( `
            ssql += ` tabsolicmanut_imagem.nosolicmanut, `
            ssql += ` tabsolicmanut_imagem.id, `
            ssql += ` tabsolicmanut_imagem.imagem, `
            ssql += ` tabsolicmanut_imagem.datareg, `
            ssql += ` tabsolicmanut_imagem.usuario `
            ssql += ` ) `
            ssql += ` VALUES `
            ssql += ` ( `
            ssql += ` :previousResult, `
            ssql += ` (SELECT COALESCE(MAX(T1.id),0)+1 FROM tabsolicmanut_imagem T1), `
            ssql += ` '${imagem.imagem}', `
            ssql += ` '${datareg}', `
            ssql += ` NULL `
            ssql += ` ) `
            ssql += ` RETURNING `
            ssql += ` tabsolicmanut_imagem.nosolicmanut, `
            ssql += ` tabsolicmanut_imagem.id, `
            ssql += ` tabsolicmanut_imagem.imagem, `
            ssql += ` tabsolicmanut_imagem.datareg, `
            ssql += ` tabsolicmanut_imagem.usuario `

            return ssql
        }

        var queries = []

        queries.push({ sql: solicManutQuery(), params: [] })

        imagens.forEach((imagem) => {
            queries.push({ sql: solicManutImagesQuery(imagem), params: [] })
        })

        executeQuery(ssql, function (placaErr, placaResult) {
            if (placaErr) {
                return res.status(200).json(placaErr.toString())
            } else {
                executeSequentialManutQueries(
                    queries,
                    function (insertErr, insertResult) {
                        if (insertErr) {
                            console.log({ insertErr })
                            return res.status(200).json(insertErr.toString())
                        } else {
                            return res.status(200).json(insertResult)
                        }
                    }
                )
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}


function executeSequentialManutQueries(sqlParamsArray, callback) {
    firebird.attach(dbOptions, function (err, db) {
        if (err) {
            return callback(err, [])
        }

        db.transaction(
            firebird.ISOLATION_READ_COMMITTED,
            function (err, transaction) {
                if (err) {
                    return callback(err, [])
                }

                var nosolicmanutResultValue

                executeNextQuery(0, undefined)

                function executeNextQuery(index, result) {
                    if (index >= sqlParamsArray.length) {
                        transaction.commit(function (err) {
                            if (err) {
                                transaction.rollback()
                                db.detach()
                                return callback(err, [])
                            }
                            db.detach()
                            return callback(undefined, result)
                        })
                        return
                    }

                    var sqlParams = sqlParamsArray[index]
                    var sql = sqlParams.sql
                    var params = sqlParams.params
                    var keyword = ':previousResult'

                    if (
                        result &&
                        typeof result === 'object' &&
                        result.hasOwnProperty('nosolicmanut')
                    ) {
                        nosolicmanutResultValue = Object.values(result)[0]
                    }

                    if (
                        result &&
                        typeof result === 'object' &&
                        sql.includes(keyword)
                    ) {
                        sql = sql.replace(
                            ':previousResult',
                            nosolicmanutResultValue
                        )
                    }

                    transaction.query(sql, params, function (err, result) {
                        if (err) {
                            transaction.rollback()
                            db.detach()
                            return callback(err, [])
                        }
                        executeNextQuery(index + 1, result)
                    })
                }
            }
        )
    })
}

export { inserirSolicManutComImagens }
