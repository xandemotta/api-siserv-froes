import { executeQuery } from '../../config/database.js'

async function listarEmails(req, res) {
    const { nocli, notipfre } = req.body

    if (!nocli) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado o código do cliente. ' })
    }

    let ssql = ` SELECT `
    ssql += ` tabcli.NOCLI, `
    ssql += ` tabcli.NOMCLI, `
    ssql += ` tabcli.CGCCLI, `
    ssql += ` tabcli_email.EMAIL, `
    ssql += ` tabcli_email.TIPOEMAIL, `
    ssql += ` tabcli_email.NOTIPFRE `
    ssql += ` FROM tabcli_email `
    ssql += ` INNER JOIN tabcli on tabcli.NOCLI = tabcli_email.NOCLI `
    ssql += ` WHERE tabcli_email.NOCLI = ${nocli} `
    ssql += ` and tabcli_email.TIPOEMAIL = 'FOLLOW UP' `

    notipfre
        ? (ssql += ` and tabcli_email.NOTIPFRE = ${notipfre} `)
        : (ssql += ` `)

    try {
        executeQuery(ssql, [], async function (err, result) {
            if (err) {
                return res.status(500).json(err)
            } else {
                return res.status(200).json(result)
                // return res.status(200).json(result)
            }
        })
    } catch (error) {
        return res.sendStatus(500)
    }
}

export { listarEmails }
