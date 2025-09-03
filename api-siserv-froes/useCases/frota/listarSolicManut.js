import { executeQuery } from '../../config/database.js'

async function listarSolicManut(req, res) {
    try {
        const { cpfmot, nomot, nosolicmanut } = req.body

        // if(!nomot) {
        //   return res.status(400).send({message: "Precisa informar o código do motorista."});
        // }

        let ssql = ` SELECT `
        ssql += ` tabsolicmanut.nosolicmanut, `
        ssql += ` tabsolicmanut.datareg, `
        ssql += ` tabsolicmanut.dataalt, `
        ssql += ` tabsolicmanut.placa, `
        ssql += ` tabsolicmanut.descricao, `
        ssql += ` tabsolicmanut.risco, `
        ssql += ` tabsolicmanut.cpfmot, `
        ssql += ` tabsolicmanut.nomot, `
        ssql += ` mot.nomcli AS nommot, `
        ssql += ` tabsolicmanut.codigotransacao, `
        ssql += ` tabsolicmanut.dataemi, `
        ssql += ` tabsolicmanut.app_situacao `
        ssql += ` FROM tabsolicmanut `
        ssql += ` LEFT OUTER JOIN tabcli mot on mot.nocli = tabsolicmanut.nomot `
        ssql += ` WHERE tabsolicmanut.nosolicmanut > 0 `

        nosolicmanut
            ? (ssql += ` AND tabsolicmanut.nosolicmanut = ${nosolicmanut} `)
            : (ssql += ` `)

        cpfmot
            ? (ssql += ` AND tabsolicmanut.cpfmot = '${cpfmot}' `)
            : (ssql += ` `)

        nomot
            ? (ssql += ` AND tabsolicmanut.nomot = '${nomot}' `)
            : (ssql += ` `)

        ssql += ` GROUP BY tabsolicmanut.nosolicmanut, `
        ssql += ` tabsolicmanut.datareg, `
        ssql += ` tabsolicmanut.dataalt, `
        ssql += ` tabsolicmanut.placa, `
        ssql += ` tabsolicmanut.descricao, `
        ssql += ` tabsolicmanut.risco, `
        ssql += ` tabsolicmanut.cpfmot, `
        ssql += ` tabsolicmanut.nomot, `
        ssql += ` nommot, `
        ssql += ` tabsolicmanut.codigotransacao, `
        ssql += ` tabsolicmanut.dataemi, `
        ssql += ` tabsolicmanut.app_situacao `
        ssql += ` order by tabsolicmanut.nosolicmanut desc `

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

export { listarSolicManut }
