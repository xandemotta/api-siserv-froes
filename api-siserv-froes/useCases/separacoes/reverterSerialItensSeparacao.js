import {
    executeQuery,
    executeSequentialQueries,
} from '../../config/database.js'
import { dateAndTime, dateFirebird } from '../../utils/formatDate.js'
import firebird from 'node-firebird'
import { dbOptions } from '../../config/database.js'

async function reverterSerialSeparacaoItem(req, res) {
    const { nosepara, noosmov, itens } = req.body

    if (!nosepara) {
        return res.status(400).send({
            message: 'Precisa informar o campo NOSEPARA.',
        })
    }

    if (!noosmov) {
        return res.status(400).send({
            message: 'Precisa informar o campo NOOSMOV.',
        })
    }

    if (!itens) {
        return res.status(400).send({
            message: 'Precisa informar a lista de itens com os seriais.',
        })
    }

    try {
        let data = new Date()
        let dataAtual = await dateFirebird(data)

        function deleteSerialItemQuery(serialItem) {
            let ssql = ` DELETE FROM TABSEPARA_MOV_SERIAL `
            ssql += ` WHERE `
            ssql += ` TABSEPARA_MOV_SERIAL.nosepara = ${serialItem.nosepara} `
            ssql += ` AND TABSEPARA_MOV_SERIAL.noosmov = ${serialItem.noosmov} `
            ssql += ` AND TABSEPARA_MOV_SERIAL.itemnoosmov = ${serialItem.itemnoosmov} `
            ssql += ` AND TABSEPARA_MOV_SERIAL.nopro = ${serialItem.nopro} `
            ssql += ` AND TABSEPARA_MOV_SERIAL.noserial = '${serialItem.noserial}' `
            return ssql
        }

        function updateSerialItemQuery(serialItem) {
            let ssql = ` UPDATE `
            ssql += ` TABSERIAL SET `
            ssql += ` TABSERIAL.utilizado = '${serialItem.utilizado}' `
            ssql += ` WHERE TABSERIAL.noserial = '${serialItem.noserial}' `
            ssql += ` RETURNING  `
            ssql += ` TABSERIAL.noserial, `
            ssql += ` TABSERIAL.utilizado `
            return ssql
        }

        var queries = []

        itens.forEach((item) => {
            queries.push({ sql: deleteSerialItemQuery(item), params: [] })
            queries.push({ sql: updateSerialItemQuery(item), params: [] })
        })

        executeSequentialSerialItemQueries(queries, function (err, result) {
            if (err) {
                console.log(queries, err)
                res.status(500).json(err)
            } else {
                console.log(queries)
                res.status(200).json(result)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

function executeSequentialSerialItemQueries(sqlParamsArray, callback) {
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

export { reverterSerialSeparacaoItem }
