import {
    executeQuery,
    executeSequentialQueries,
} from '../../config/database.js'
import { dateAndTime, dateFirebird } from '../../utils/formatDate.js'
import firebird from 'node-firebird'
import { dbOptions } from '../../config/database.js'

async function conferirVolumes(req, res) {
    const { noosmovtransp, noosmov, itens, conferir } = req.body

    if (!noosmovtransp) {
        return res.status(400).send({
            message: 'Precisa informar o campo NOOSMOVTRANSP.',
        })
    }

    if (!noosmov) {
        return res.status(400).send({
            message: 'Precisa informar o campo NOOSMOV.',
        })
    }

    if (!itens) {
        return res.status(400).send({
            message: 'Precisa informar o campo ITENS.',
        })
    }

    if (!conferir) {
        return res.status(400).send({
            message: 'Precisa informar o campo CONFERIR.',
        })
    }

    try {
        let data = new Date()
        let dataAtual = await dateFirebird(data)

        function updateVolumeItemQuery(item) {
            let ssql = ` UPDATE `
            ssql += ` TABVOLUME SET `
            conferir == 'T'
                ? (ssql += ` TABVOLUME.conf_datahora = '${item.conf_datahora}', `)
                : (ssql += ` TABVOLUME.conf_datahora = NULL, `)
            conferir == 'T'
                ? (ssql += ` TABVOLUME.conf_noseparador = '${item.conf_noseparador}' `)
                : (ssql += ` TABVOLUME.conf_noseparador = NULL `)
            ssql += ` WHERE TABVOLUME.noserialvolume = '${item.noserialvolume}' `
            ssql += ` AND TABVOLUME.noosmov = '${noosmov}' `
            ssql += ` AND TABVOLUME.noosmovtransp = '${noosmovtransp}' `
            ssql += ` RETURNING  `
            ssql += ` TABVOLUME.noserialvolume, `
            ssql += ` TABVOLUME.noosmovtransp, `
            ssql += ` TABVOLUME.noosmov, `
            ssql += ` TABVOLUME.conf_datahora, `
            ssql += ` TABVOLUME.conf_noseparador `
            return ssql
        }

        var queries = []

        itens.forEach((item) => {
            queries.push({ sql: updateVolumeItemQuery(item), params: [] })
        })

        executeSequentialVolumeQuery(queries, function (err, result) {
            if (err) {
                console.log(queries, err)
                res.status(500).json(err)
            } else {
                res.status(200).json(result)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

function executeSequentialVolumeQuery(sqlParamsArray, callback) {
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

export { conferirVolumes }
