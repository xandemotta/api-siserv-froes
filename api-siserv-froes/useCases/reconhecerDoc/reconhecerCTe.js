import { formatCnpj, needsFormatting } from '../../utils/formatCNPJ.js'
import { reconhecer } from '../../utils/reconhecer.js'

async function reconhecerCTe(base64Image) {
    const text = await reconhecer(base64Image)

    try {
        const regexChaveCTe = /\b(\d{4}\.?){10}\d{4}\b/
        const regexCNPJ = /\b\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}\b/g
        const keywords = [
            'REMETENTE',
            'DESTINATÁRIO',
            'EXPEDIDOR',
            'RECEBEDOR',
            'TOMADOR DE SERVIÇO',
        ]

        const matchChave = text.match(regexChaveCTe)
        const matchCNPJ = text.match(regexCNPJ)

        let chaveCTe = null
        let cnpjs = []
        let empresas = {}
        let emiCNPJ
        let remCNPJ
        let destCNPJ
        let expCNPJ
        let recCNPJ
        let tomCNPJ

        var lines = text.split('\n')

        keywords.forEach((keyword) => {
            const regex = new RegExp(
                `${keyword.replace('Á', '[ÁAa]')}\\s*:\\s*(.*?)(?=${keywords
                    .map((k) => k.replace('Á', '[ÁAa]'))
                    .join('|')}|$)`,
                'i'
            )
            const matchEmpresa = text.match(regex)

            if (matchEmpresa) {
                switch (keyword) {
                    case 'REMETENTE':
                        empresas.remetente = matchEmpresa[1].trim()
                        break
                    case 'DESTINATÁRIO':
                        empresas.destinatario = matchEmpresa[1].trim()
                        break
                    case 'EXPEDIDOR':
                        empresas.expedidor = matchEmpresa[1].trim()
                        break
                    case 'RECEBEDOR':
                        empresas.recebedor = matchEmpresa[1].trim()
                        break
                    case 'TOMADOR DE SERVIÇO':
                        empresas.tomador = matchEmpresa[1].trim()
                        break
                    default:
                        break
                }
            } else {
                switch (keyword) {
                    case 'REMETENTE':
                        empresas.remetente = 'Não encontrado'
                        break
                    case 'DESTINATÁRIO':
                        empresas.destinatario = 'Não encontrado'
                        break
                    case 'EXPEDIDOR':
                        empresas.expedidor = 'Não encontrado'
                        break
                    case 'RECEBEDOR':
                        empresas.recebedor = 'Não encontrado'
                        break
                    case 'TOMADOR DE SERVIÇO':
                        empresas.tomador = 'Não encontrado'
                        break
                    default:
                        break
                }
            }
        })

        if (matchChave) {
            chaveCTe = matchChave[0]
            chaveCTe = chaveCTe.replace(/\./g, '')
        } else {
            chaveCTe = null
        }

        if (matchCNPJ) {
            let cnpjsData = [...matchCNPJ]
            cnpjs = cnpjsData.map((cnpj) => {
                if (needsFormatting(cnpj)) {
                    return formatCnpj(cnpj)
                }
                return cnpj
            })

            emiCNPJ = cnpjs[0]
            remCNPJ = cnpjs[1]
            destCNPJ = cnpjs[2]
            expCNPJ = cnpjs[3]
            recCNPJ = cnpjs[4]
            tomCNPJ = cnpjs[5]
        }

        empresas = {
            remetente: {
                nome: empresas.remetente,
                cnpj: remCNPJ,
            },
            destinatario: {
                nome: empresas.destinatario,
                cnpj: destCNPJ,
            },
            expedidor: {
                nome: empresas.expedidor,
                cnpj: expCNPJ,
            },
            recebedor: {
                nome: empresas.recebedor,
                cnpj: recCNPJ,
            },
            tomador: {
                nome: empresas.tomador,
                cnpj: tomCNPJ,
            },
        }

        if (
            chaveCTe ||
            emiCNPJ ||
            remCNPJ ||
            destCNPJ ||
            expCNPJ ||
            recCNPJ ||
            tomCNPJ
        ) {
            if (cnpjs.length !== 6) {
                let result = {
                    error: false,
                    retorno_mm:
                        'Documento legível! Verifique se as informações estão de acordo.',
                    aviso: 'Quantidade lida de CNPJs diferente da do CTe, verifique cada CNPJ lido.',
                    legivel: 'T',
                    chaveCTe,
                    cnpjs,
                    empresas,
                    text: lines.toString(),
                }
                return result
            }
            let result = {
                error: false,
                retorno_mm:
                    'Documento legível! Verifique se as informações estão de acordo.',
                aviso: null,
                legivel: 'T',
                chaveCTe,
                cnpjs,
                empresas,
                text: lines.toString(),
            }
            return result
        }

        if (!chaveCTe && !tomCNPJ && !emiCNPJ) {
            let result = {
                error: true,
                retorno_mm:
                    'Falha ao reconhecer documento. Tente novamente com uma imagem mais nítida.',
                aviso: null,
                legivel: 'F',
                chaveCTe,
                cnpjs,
                empresas,
                text: lines.toString(),
            }
            return result
        }
    } catch (error) {
        const retorno_mm =
            'Falha ao reconhecer documento. Tente novamente com uma imagem mais nítida.'
        return { error: true, data: error.toString(), retorno_mm: retorno_mm }
    }
}

export { reconhecerCTe }
