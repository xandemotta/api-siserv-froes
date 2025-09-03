import { executeQuery } from '../../config/database.js'
import { loginSiservAuth } from '../auth/loginSiservAuth.js'
import { TextDecoder } from 'util'
// const iconv = require('iconv-lite')
const decoder = new TextDecoder('iso-8859-2')

async function queryDatabase(req, res) {
    const authHeader = req.headers.authorization
    const sqlQuery = req.headers['x-sql-query']

    if (!authHeader || !authHeader.startsWith('Basic ')) {
        return res
            .status(400)
            .send({ message: 'Header de autorização ausente ou inválido.' })
    }

    if (!sqlQuery) {
        return res.status(400).send({
            message: 'Precisa ser informado o SQL no header X-SQL-Query.',
        })
    }

    try {
        const base64Credentials = authHeader.split(' ')[1] // Remove "Basic "
        const credentials = Buffer.from(base64Credentials, 'base64').toString(
            'utf-8'
        )
        const [usuario, senha] = credentials.split(':')

        if (!usuario || !senha) {
            return res
                .status(400)
                .send({ message: 'Usuário ou senha inválidos.' })
        }

        const loginResult = await loginSiservAuth({
            username: usuario,
            password: senha,
        })

        if (!loginResult) {
            return res.status(400).send({
                message: 'Não foi possivel obter resposta da API-SISERV-AUTH.',
            })
        }

        const token = loginResult?.accessToken

        if (!token) {
            return res.status(400).send(loginResult)
        }

        console.log(
            `[${new Date()}]: /queryDatabase: `,
            ' CPF: ',
            loginResult?.account?.cpf,
            ' id: ',
            loginResult?.account?.id,
            'realizando query na database.'
        )

        console.log({ sqlQuery })

        executeQuery(sqlQuery, [], async function (err, result) {
            if (err) {
                return res.status(200).json({ err, sql: sqlQuery })
            } else {
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        console.log(error)
        return res.status(200).json({ err: error, sql: sqlQuery })
    }
}

export { queryDatabase }
