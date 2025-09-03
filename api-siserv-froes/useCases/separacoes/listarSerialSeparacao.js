import firebird from 'node-firebird'
import { dbOptions } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function listarSerialSeparacao(req, res) {
    const { code, nopro, qtde, noos, item } = req.body

    if (!code) {
        return res
            .status(400)
            .send({ message: 'Precisa ao menos informar um CODE' })
    }

    var nopallet = null

    if (typeof code == 'number') {
        nopallet = code
    }

    const serialPalletSql = () => {
        let ssql = ' select '
        ssql += ` TABSERIAL.*, tabos_pro.noos, tabos_pro.item itemos, tabpro.nompro, tabos_mov_serial.pesotara `
        ssql += ` from TABSERIAL `
        ssql += ` INNER JOIN TABPRO ON TABPRO.NOPRO = tabserial.NOPRO `
        ssql += ` inner join tabos_mov_serial on tabserial.noserial = tabos_mov_serial.noserial `
        ssql += `                     and tabserial.nopro = tabos_mov_serial.nopro `
        ssql += `                     and tabserial.noosmov = tabos_mov_serial.noosmov `
        ssql += ` inner join tabos_pro on tabos_pro.noosmov = tabos_mov_serial.noosmov `
        ssql += `                     and tabos_pro.noosmov_item = tabos_mov_serial.item `
        ssql += `                     and tabos_pro.nopro = tabos_mov_serial.nopro `
        ssql += ` left outer join tabpallet on tabpallet.nopallet = tabserial.nopallet `
        ssql += ` where TABSERIAL.nopallet = ${nopallet} `
        ssql += `   and (tabpallet.misto = 'F' or tabpallet.misto is null) `
        ssql += `   and tabserial.utilizado = 'T' `

        return ssql
    }

    const serialProdutoSql = () => {
        let ssql = ` select `
        qtde ? (ssql += ` first ${qtde} `) : (ssql += ` `)
        ssql += ` TABSERIAL.*, tabos_pro.noos, tabos_pro.item itemos, tabpro.nompro, tabos_mov_serial.pesotara, tabpro.barpro `
        ssql += `  from TABSERIAL `
        ssql += ` INNER JOIN TABPRO ON TABPRO.NOPRO = tabserial.NOPRO `
        ssql += ` inner join tabos_mov_serial on tabserial.noserial = tabos_mov_serial.noserial `
        ssql += ` inner join tabos_pro on tabos_pro.noosmov = tabos_mov_serial.noosmov `
        ssql += `                     and tabos_pro.noosmov_item = tabos_mov_serial.item `
        ssql += ` where tabpro.barpro = '${code}' `
        ssql += `   and tabserial.utilizado = 'T' `
        ssql += `   and tabos_pro.noos = ${noos} `
        ssql += `   and tabos_pro.item = ${item} `
        ssql += `   and tabpro.nopro = ${nopro} `

        return ssql
    }

    const serialSeparacaoSql = () => {
        let ssql = ` select `
        ssql += ` TABSERIAL.*,
                                        TABOS_PRO.NOOS,
                                        TABOS_PRO.ITEM ITEMOS,
                                        TABPRO.NOMPRO,
                                        TABOS_MOV_SERIAL.PESOTARA `
        ssql += `  from TABSERIAL `
        ssql += ` INNER JOIN TABPRO ON TABPRO.NOPRO = tabserial.NOPRO `
        ssql += ` inner join tabos_mov_serial on tabserial.noserial = tabos_mov_serial.noserial `
        ssql += `                     and TABSERIAL.noosmov = TABOS_MOV_SERIAL.noosmov `
        ssql += `                      and TABSERIAL.nopro = TABOS_MOV_SERIAL.nopro `
        ssql += ` inner join tabos_pro on tabos_pro.noosmov = tabos_mov_serial.noosmov `
        ssql += `                     and tabos_pro.noosmov_item = tabos_mov_serial.item `
        ssql += `                     and TABOS_PRO.nopro = TABOS_MOV_SERIAL.nopro `
        ssql += ` where (((TABSERIAL.NOSERIAL_MASTER = '${code}') and (TABSERIAL.NOSERIAL <> '${code}')) OR (TABSERIAL.NOSERIAL = '${code}')) `
        ssql += ` and (((TABSERIAL.NOSERIAL_MASTER = '${code}') and (TABSERIAL.NOSERIAL <> TABSERIAL.NOSERIAL_MASTER)) `
        ssql += `      OR ((TABSERIAL.NOSERIAL = '${code}') and (TABSERIAL.NOSERIAL <> TABSERIAL.NOSERIAL_MASTER))) `
        ssql += `   and tabserial.utilizado = 'T' `
        ssql += ` and TABSERIAL.STATUS = 'E' `

        return ssql
    }

    const queries = [
        serialPalletSql(),
        serialProdutoSql(),
        serialSeparacaoSql(),
    ]

    try {
        const result = await executeQueriesSequentially(queries)
        const fieldsToClean = ['nompro']
        const cleanedResult = cleanResultFields(result, fieldsToClean)
        return res.status(200).json(cleanedResult)
    } catch (error) {
        // console.log(error.toString())
        res.sendStatus(500)
    }
}

function executeQueriesSequentially(queries) {
    return new Promise((resolve, reject) => {
        firebird.attach(dbOptions, function (err, db) {
            if (err) {
                return reject(err)
            }

            db.transaction(
                firebird.ISOLATION_READ_COMMITTED,
                function (err, transaction) {
                    if (err) {
                        db.detach()
                        return reject(err)
                    }

                    async function executeNextQuery(index) {
                        if (index >= queries.length) {
                            transaction.rollback()
                            db.detach()
                            return resolve({
                                message: 'Não foi encontrado nenhum serial',
                            })
                        }

                        const sql = queries[index]

                        transaction.query(sql, [], function (err, result) {
                            // console.log('executing query index: ', index, sql)
                            if (err) {
                                // console.log(
                                //     `Error in query at index ${index}:`,
                                //     err
                                // )
                                return executeNextQuery(index + 1)
                            }

                            if (result.length > 0 && result[0].noserial) {
                                transaction.commit(function (err) {
                                    if (err) {
                                        transaction.rollback()
                                        db.detach()
                                        return reject(err)
                                    }
                                    db.detach()
                                    return resolve(result)
                                })
                            } else {
                                executeNextQuery(index + 1)
                            }
                        })
                    }

                    executeNextQuery(0)
                }
            )
        })
    })
}

export { listarSerialSeparacao }
