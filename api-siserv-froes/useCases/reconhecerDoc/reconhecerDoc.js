import { reconhecerRg } from './reconhecerRg.js'
import { reconhecerCnh } from './reconhecerCnh.js'
import { reconhecerCTe } from './reconhecerCTe.js'
import {
    paula,
    jaime,
    alex,
    cnhteste,
    cnhteste2,
    cnhteste3,
    cnhteste4,
    cteteste,
    cteteste2,
    cteteste3,
    cteteste4,
    cteteste5,
    nfeteste,
    nfseteste,
} from '../../utils/base64teste.js'
import { dateAndTime } from '../../utils/formatDate.js'
import { reconhecerNFe } from './reconhecerNFe.js'
import { reconhecerNFSe } from './reconhecerNFSe.js'

async function reconhecerDoc(req, res) {
    const date = new Date()
    const dataAtual = `[${await dateAndTime(date)}]`

    console.log(dataAtual + ': Chamou a rota reconhecerDoc.')

    // const { imagem_base64, tipo_doc } = req.body
    let imagem_base64 = nfseteste
    const { tipo_doc } = req.body

    if (imagem_base64 === '' || imagem_base64 === undefined) {
        return res.status(200).send({
            error: true,
            retorno_mm:
                'Falha ao reconhecer documento. A api recebeu um objeto de imagem vazio. Por favor tente enviar novamente.',
        })
    }

    if (tipo_doc === '' || tipo_doc === undefined) {
        return res.status(200).send({
            error: true,
            retorno_mm:
                'Falha ao reconhecer documento. A api recebeu um tipo de documento vazio. Por favor informe um tipo de documento válido.',
        })
    }

    try {
        let result

        switch (tipo_doc) {
            case 'RG':
                result = await reconhecerRg(imagem_base64)
                break
            case 'CNH':
                result = await reconhecerCnh(imagem_base64)
                break
            case 'CTE':
                result = await reconhecerCTe(imagem_base64)
                break
            case 'NFE':
                result = await reconhecerNFe(imagem_base64)
                break
            case 'NFSE':
                result = await reconhecerNFSe(imagem_base64)
                break
            default:
                // Handle default case if needed
                break
        }

        return res.status(200).send(result)
    } catch (error) {
        return res.status(200).send({
            error: true,
            retorno_mm:
                'Falha ao realizar reconhecimento. Tente novamente com uma imagem mais nítida.',
            retorno_erro: error.toString(),
        })
    }
}

export { reconhecerDoc }
