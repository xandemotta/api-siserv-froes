import { executeQuery } from '../../config/database.js'

async function listarSerialSeparacaoItem(req, res) {
    const { nosepara, noosmov, itemnoosmov } = req.body
    try {
        let ssql = ` SELECT `
        ssql += ` TABSEPARA_MOV_SERIAL.nosepara, `
        ssql += ` TABSEPARA_MOV_SERIAL.noosmov, `
        ssql += ` TABSEPARA_MOV_SERIAL.itemnoosmov, `
        ssql += ` TABSEPARA_MOV_SERIAL.nopro, `
        ssql += ` TABSEPARA_MOV_SERIAL.datareg, `
        ssql += ` TABSEPARA_MOV_SERIAL.dataalt, `
        ssql += ` TABSEPARA_MOV_SERIAL.usuario, `
        ssql += ` TABSEPARA_MOV_SERIAL.noserial, `
        ssql += ` TABPRO.nompro, `
        ssql += ` TABPRO.barpro `
        ssql += ` FROM TABSEPARA_MOV_SERIAL `
        ssql += ` LEFT OUTER JOIN TABPRO ON TABPRO.nopro = TABSEPARA_MOV_SERIAL.nopro `
        ssql += ` WHERE TABSEPARA_MOV_SERIAL.nosepara = ${nosepara} `
        ssql += ` AND TABSEPARA_MOV_SERIAL.noosmov = ${noosmov} `
        ssql += ` AND TABSEPARA_MOV_SERIAL.itemnoosmov = ${itemnoosmov} `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                res.status(500).json(err)
            } else {
                res.status(200).json(result)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { listarSerialSeparacaoItem }
