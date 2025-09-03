import { showWarningMessage } from '@/lib/toast/toasts'

export function readDocKey(key: string) {
    let newKey = ''
    if (key.startsWith('https://')) {
        let params = new URLSearchParams(key.split('?')[1])
        let firstParam = [...params.keys()][0]
        newKey = params.get(firstParam)
    } else {
        newKey = key
    }

    if (!/^\d{44}$/.test(newKey)) {
        return {
            error: true,
            message:
                'A chave de acesso deve conter exatamente 44 dígitos numéricos.',
        }
    }

    const uf = newKey.substring(0, 2)
    const emissionDate = newKey.substring(2, 6)
    const emissionCnpj = newKey.substring(6, 20)
    const docModel = newKey.substring(20, 22)
    const docSeries = newKey.substring(22, 25)
    const docNumber = newKey.substring(25, 34)
    const docCode = newKey.substring(34, 42)
    const docDigit = newKey.substring(43, 44)

    let docType
    if (docModel === '55') {
        docType = 'NFe'
    } else if (docModel === '57') {
        docType = 'CTe'
    } else {
        return { error: true, message: 'Modelo de documento desconhecido.' }
    }

    return {
        key: newKey,
        docType,
        uf,
        emissionDate,
        emissionCnpj,
        docModel,
        docSeries,
        docNumber,
        docCode,
        docDigit,
    }
}
