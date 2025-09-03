import {
    executeQuery,
    executeSequentialQueries,
} from '../../config/database.js'
import { dateAndTime, dateFirebird } from '../../utils/formatDate.js'
import firebird from 'node-firebird'
import { dbOptions } from '../../config/database.js'

async function inserirManutPneuLista(req, res) {
    try {
        const { placa, cpfmot, pneus_manut } = req.body

        if (!pneus_manut) {
            return res.status(400).send({
                message: 'Precisa informar a lista de manutenções de pneu.',
            })
        }

        if (!cpfmot) {
            return res.status(400).send({
                message: 'Precisa informar a lista de manutenções de pneu.',
            })
        }

        if (!placa) {
            return res.status(400).send({
                message: 'Precisa informar a lista de manutenções de pneu.',
            })
        }

        let data = new Date()
        let dataAtual = await dateFirebird(data)

        function pneuManutQuery(manut) {
            let ssql = ` INSERT INTO tabmanut_pneu `
            ssql += ` ( `
            ssql += ` tabmanut_pneu.nomanutpneu, `
            ssql += ` tabmanut_pneu.dataalt, `
            ssql += ` tabmanut_pneu.datareg, `
            ssql += ` tabmanut_pneu.usuario, `
            ssql += ` tabmanut_pneu.nopneu, `
            ssql += ` tabmanut_pneu.placa, `
            ssql += ` tabmanut_pneu.km, `
            ssql += ` tabmanut_pneu.cpfmot, `
            ssql += ` tabmanut_pneu.app_situacao `
            ssql += ` ) `
            ssql += ` VALUES `
            ssql += ` ( `
            ssql += ` (SELECT COALESCE(MAX(T1.nomanutpneu),0)+1 FROM tabmanut_pneu T1), `
            ssql += ` '${dataAtual}', `
            ssql += ` '${dataAtual}', `
            ssql += ` NULL,`
            ssql += ` ${manut.nopneu},`
            manut.placa ? (ssql += ` '${manut.placa}',`) : (ssql += ` NULL, `)
            manut.km ? (ssql += ` ${manut.km},`) : (ssql += ` NULL, `)
            ssql += ` '${manut.cpfmot}', `
            ssql += ` 0 `
            ssql += ` ) `
            ssql += ` returning `
            ssql += ` tabmanut_pneu.nomanutpneu `
            return ssql
        }

        function pneuSulcoQuery(manut) {
            let ssql1 = ` INSERT INTO tabpneu_sulco `
            ssql1 += ` ( `
            ssql1 += ` tabpneu_sulco.nopneusulco, `
            ssql1 += ` tabpneu_sulco.datareg, `
            ssql1 += ` tabpneu_sulco.dataalt, `
            ssql1 += ` tabpneu_sulco.usuario, `
            ssql1 += ` tabpneu_sulco.nopneu, `
            ssql1 += ` tabpneu_sulco.placa, `
            ssql1 += ` tabpneu_sulco.km, `

            // ssql1 += ` tabpneu_sulco.codintegrador, `;
            // ssql1 += ` tabpneu_sulco.nochecklistpneu, `;
            // ssql1 += ` tabpneu_sulco.sulcofabrica, `;
            // ssql1 += ` tabpneu_sulco.sulcominimo, `;
            // ssql1 += ` tabpneu_sulco.utilizado, `;
            // ssql1 += ` tabpneu_sulco.percgeral, `;
            // ssql1 += ` tabpneu_sulco.percutilizado, `;
            // ssql1 += ` tabpneu_sulco.kmrodado, `;
            // ssql1 += ` tabpneu_sulco.alertarecap, `;
            // ssql1 += ` tabpneu_sulco.recapagem, `;

            ssql1 += ` tabpneu_sulco.valor, `
            ssql1 += ` tabpneu_sulco.valor2, `
            ssql1 += ` tabpneu_sulco.valor3, `
            ssql1 += ` tabpneu_sulco.valor4, `
            ssql1 += ` tabpneu_sulco.nomanutpneu `
            ssql1 += ` ) `
            ssql1 += ` VALUES `
            ssql1 += ` ( `
            ssql1 += ` (SELECT COALESCE(MAX(T1.nopneusulco),0)+1 FROM tabpneu_sulco T1), `
            ssql1 += ` '${dataAtual}', `
            ssql1 += ` '${dataAtual}', `
            ssql1 += ` NULL,`
            ssql1 += ` ${manut.nopneu},`
            manut.placa ? (ssql1 += ` '${manut.placa}',`) : (ssql1 += ` NULL, `)
            manut.km ? (ssql1 += ` ${manut.km},`) : (ssql1 += ` NULL, `)
            ssql1 += ` ${manut.valor},`
            ssql1 += ` ${manut.valor2},`
            ssql1 += ` ${manut.valor3},`
            ssql1 += ` ${manut.valor4}, `
            ssql1 += ` :previousResult `
            ssql1 += ` ) `
            ssql1 += ` returning `
            ssql1 += ` tabpneu_sulco.nopneusulco `
            return ssql1
        }

        function pneuCalibragemQuery(manut) {
            let ssql2 = ` INSERT INTO tabpneu_calibragem `
            ssql2 += ` ( `
            ssql2 += ` nopneucalibragem, `
            ssql2 += ` datareg, `
            ssql2 += ` dataalt, `
            ssql2 += ` nopneu, `
            ssql2 += ` valor, `
            ssql2 += ` km, `
            ssql2 += ` placa, `
            ssql2 += ` usuario, `
            ssql2 += ` nomanutpneu `
            ssql2 += ` ) `
            ssql2 += ` VALUES `
            ssql2 += ` ( `
            ssql2 += ` (SELECT COALESCE(MAX(T1.nopneucalibragem),0)+1 FROM tabpneu_calibragem T1), `
            ssql2 += ` '${dataAtual}', `
            ssql2 += ` '${dataAtual}', `
            ssql2 += ` ${manut.nopneu},`
            ssql2 += ` ${manut.calibragem},`

            manut.km ? (ssql2 += ` ${manut.km},`) : (ssql2 += ` NULL, `)
            manut.placa ? (ssql2 += ` '${manut.placa}',`) : (ssql2 += ` NULL, `)

            ssql2 += ` NULL, `
            ssql2 += ` :previousResult `
            ssql2 += ` ) `
            ssql2 += ` returning `
            ssql2 += ` tabpneu_calibragem.nopneucalibragem `
            return ssql2
        }

        var queries = []

        pneus_manut.forEach((manut) => {
            queries.push({ sql: pneuManutQuery(manut), params: [] })
            queries.push({ sql: pneuSulcoQuery(manut), params: [] })
            queries.push({ sql: pneuCalibragemQuery(manut), params: [] })
        })

        executeSequentialManutPneuQueries(queries, function (err, result) {
            if (err) {
                console.log(err)
                res.status(500).json(err)
            } else {
                res.status(200).json(result)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

function executeSequentialManutPneuQueries(sqlParamsArray, callback) {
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

                var nomanutResultValue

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
                        result.hasOwnProperty('nomanutpneu')
                    ) {
                        nomanutResultValue = Object.values(result)[0]
                        console.log(
                            'result hasOwnProperty nomanutpneu: ',
                            nomanutResultValue
                        )
                    }

                    if (
                        result &&
                        typeof result === 'object' &&
                        sql.includes(keyword)
                    ) {
                        console.log(keyword, nomanutResultValue)
                        sql = sql.replace(':previousResult', nomanutResultValue)
                    }

                    console.log(sql)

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

export { inserirManutPneuLista }
