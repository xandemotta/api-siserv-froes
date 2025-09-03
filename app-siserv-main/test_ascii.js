function encryptASCIIJson(json, offset = 20) {
    // Converte o JSON para uma string
    const jsonString = JSON.stringify(json)

    // Transforma cada caractere da string JSON
    const encryptedString = jsonString
        .split('')
        .map((char) => {
            // Converte o caractere para ASCII, aplica o deslocamento, e converte de volta para caractere
            return String.fromCharCode(char.charCodeAt(0) + offset)
        })
        .join('')

    return encryptedString
}

function createDeepLink(user, password, route, data) {
    const encryptedUser = encryptASCIIJson(user)
    const encryptedPassword = encryptASCIIJson(password)
    const encryptedData = encryptASCIIJson(data)
    const dataObj = {
        user: encryptedUser,
        password: encryptedPassword,
        route,
        data: encryptedData,
    }
    const dataJSON = JSON.stringify(dataObj)
    const encodedData = encodeURIComponent(dataJSON)

    const deepLinkUrl = `siserv://${encodedData}`
    return deepLinkUrl
}

// Example usage
const exampleJson = {
    route: '(drawer)/driver/(travels)/travel',
    id_company: 'clv5ly6kp0000tsh99f85za43',
    noviagem: 6,
    statusviagem: 'Pendente  ',
    data: '2024-07-08T03:00:00.000Z',
    placacav: 'AAD7A59',
    placacar: 'ACN8D58',
    placacar2: null,
    kmpercorrer: null,
    peso_carga: 1,
    especie: 'DIVEROS',
    prod_pred: 'CFE NOTA FISCAL',
    vlr_mot: 700,
    app_situacao: 0,
    end_coleta: 'EST JOSE ALVES, Nº 721, ',
    end_entrega: 'ROD BR 101, KM 112, Nº 700, ',
    nocli_tom: 4009,
    nomcli_tom: '4009 - TESTE',
    nomcli_contr: null,
    nomcid_ori: 'ITAPOA',
    ufcid_ori: 'SC',
    nomcid_dest: 'ITAJAI',
    ufcid_dest: 'SC',
    tipo_reboque: 'PORTA CONTAINER 40 3 EIXOS',
    tipo_reboque2: null,
    dataagend: null,
    horaagend: null,
    datacoleta: null,
    horacoleta: null,
    list_ctrc: null,
    emails: [
        {
            id_company: 'clv5ly6kp0000tsh99f85za43',
            nocli: 4009,
            nomcli: '4009 - TESTE',
            cgccli: '03.857.930/0014-79',
            email: 'tech.alexp@gmail.com',
            tipoemail: 'FOLLOW UP',
            notipfre: 1,
        },
    ],
    etapas_nomes: {
        etapa_descr0: 'Em viagem',
        etapa_descr1: 'Estou no local',
        etapa_descr2: 'Carga / Descarga',
        etapa_descr3: 'Concluido',
    },
    etapas: [
        {
            id_company: 'clv5ly6kp0000tsh99f85za43',
            app_situacao: null,
            cancelar: 'F',
            cancelar_motivo: null,
            cep: '89219-900',
            datareg: '2024-12-03T14:41:15.826Z',
            destino: '1003 TESTE NOME CNPJ JOINVILLE',
            docfiscal: '',
            endereco: 'RUA DONA FRANCISCA 7200 ZONA INDUSTRIAL',
            item: 9,
            latitude: '-26.2458034',
            lista_cte: null,
            lista_mdfe: null,
            lista_nf: null,
            longitude: '-48.8827102',
            nocontainner: null,
            noetapa: 3,
            nometapa: 'RETORNO VAZIO',
            nominuta: null,
            nomovtra: null,
            notipfre: null,
            noviagem: 6,
            padraocoleta: 'F',
            padraoentrega: 'F',
            padraoestufagem: 'F',
            padraoretorno: 'T',
            processocliente: '',
            reentrega: 'F',
            reentrega_motivo: null,
            sequencia: 3,
        },
        {
            id_company: 'clv5ly6kp0000tsh99f85za43',
            app_situacao: null,
            cancelar: 'F',
            cancelar_motivo: null,
            cep: '88311-600',
            datareg: '2024-12-03T14:41:15.841Z',
            destino: '2189 TESTE ITAJAI',
            docfiscal: '',
            endereco: 'ROD BR 101 KM 112 700 SALSEIROS',
            item: 10,
            latitude: '-26.864215225918482',
            lista_cte: null,
            lista_mdfe: null,
            lista_nf: '1',
            longitude: '-48.7287432788505',
            nocontainner: 'UETU 600602-9',
            noetapa: 2,
            nometapa: 'ENTREGA',
            nominuta: 4094,
            nomovtra: 8188,
            notipfre: 5,
            noviagem: 6,
            padraocoleta: 'F',
            padraoentrega: 'T',
            padraoestufagem: 'F',
            padraoretorno: 'F',
            processocliente: 'DEVOLUO DE VAZIO SKM2388SCDI',
            reentrega: 'F',
            reentrega_motivo: null,
            sequencia: 2,
        },
        {
            id_company: 'clv5ly6kp0000tsh99f85za43',
            app_situacao: null,
            cancelar: 'F',
            cancelar_motivo: null,
            cep: '89249-000',
            datareg: '2024-12-03T14:41:15.841Z',
            destino: '1414 TESTE ITAPOA',
            docfiscal: '',
            endereco: 'EST JOSE ALVES 721 JAGUARUNA',
            item: 11,
            latitude: '-26.115201459980046',
            lista_cte: null,
            lista_mdfe: null,
            lista_nf: null,
            longitude: '-48.62462966199841',
            nocontainner: null,
            noetapa: 1,
            nometapa: 'COLETA',
            nominuta: null,
            nomovtra: null,
            notipfre: null,
            noviagem: 6,
            padraocoleta: 'T',
            padraoentrega: 'F',
            padraoestufagem: 'F',
            padraoretorno: 'F',
            processocliente: '',
            reentrega: 'F',
            reentrega_motivo: null,
            sequencia: 1,
        },
    ],
}

const deepLink = createDeepLink(
    'admin',
    'cunha123@',
    '',
    // 'siserv://driver/(travels)/travel',
    exampleJson
)

console.log(deepLink)
