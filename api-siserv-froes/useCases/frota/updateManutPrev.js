import { executeQuery } from '../../config/database.js'
import { dateAndTime, dateFirebird } from '../../utils/formatDate.js'

async function updateManutPrev(req, res) {
    try {
        const { nomanutprev, placa, usuario } = req.body

        if (!nomanutprev) {
            return res.status(500).send({
                error: true,
                retorno_mm:
                    'Precisa informar o número da manutenção preventiva.',
            })
        }

        if (!placa) {
            return res.status(500).send({
                error: true,
                retorno_mm:
                    'Precisa informar a placa da manutenção preventiva.',
            })
        }

        if (!usuario) {
            return res.status(500).send({
                error: true,
                retorno_mm:
                    'Precisa informar o usuario que está realizando a operação.',
            })
        }

        let ssql = ` SELECT `
        ssql += ` tabfro.placa `
        ssql += ` FROM `
        ssql += ` tabfro `
        ssql += ` WHERE `
        ssql += ` tabfro.placa = '${placa}' `

        executeQuery(ssql, [], function (err, selectResult) {
            if (err) {
                return res.status(500).json(err)
            } else {
                if (
                    selectResult[0].placa === null ||
                    selectResult[0].placa === undefined
                ) {
                    return res.status(500).json({
                        error: true,
                        retorno_mm:
                            'Não foi encontrado um cadastro com a placa informada. É necessário cadastrar!',
                        ssql,
                    })
                }

                let ssql2 = ` UPDATE `
                ssql2 += ` tabmanutprev `

                ssql2 += ` SET `

                ssql2 += `   tabmanutprev.placa = '${placa}', `
                ssql2 += `   tabmanutprev.usuario = '${usuario}' `

                ssql2 += ` WHERE `

                ssql2 += `   tabmanutprev.nomanutprev = ${nomanutprev} `

                ssql2 += ` RETURNING `

                ssql2 += `   tabmanutprev.nomanutprev, `
                ssql2 += `   tabmanutprev.placa, `
                ssql2 += `   tabmanutprev.usuario `

                executeQuery(ssql2, [], function (err2, result) {
                    if (err2) {
                        return res.status(500).json(err2)
                    } else {
                        return res.status(200).json(result)
                    }
                })
            }
        })
    } catch (error) {
        return res.sendStatus(500)
    }
}

export { updateManutPrev }
