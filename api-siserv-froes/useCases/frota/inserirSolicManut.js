import { executeQuery } from '../../config/database.js'
import { formatCpf } from '../../utils/formatCPF.js'
import { getField, hasField } from '../../utils/hasField.js'

async function inserirSolicManut(req, res) {
    try {
        const { placa, descricao, cpfmot, datareg } = req.body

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

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                res.status(500).json(err)
            } else {
                let placaResult = hasField(result, 'placa')
                    ? getField(result, 'placa')
                    : null

                if (placaResult == undefined || placaResult == null) {
                    return res.status(400).send({
                        message:
                            'Não foi encontrado um registro com essa placa.',
                        body: req.body,
                    })
                }

                let ssql2 = ` INSERT INTO tabsolicmanut `
                ssql2 += ` ( `
                ssql2 += ` tabsolicmanut.nosolicmanut, `
                ssql2 += ` tabsolicmanut.datareg, `
                ssql2 += ` tabsolicmanut.dataalt, `
                ssql2 += ` tabsolicmanut.placa, `
                ssql2 += ` tabsolicmanut.descricao, `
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
                ssql2 += ` tabsolicmanut.cpfmot, `
                ssql2 += ` tabsolicmanut.nomot, `
                ssql2 += ` tabsolicmanut.datareg `

                executeQuery(ssql2, [], function (err2, result2) {
                    if (err2) {
                        res.status(500).json(err2)
                    } else {
                        res.status(200).json(result2)
                    }
                })
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { inserirSolicManut }
