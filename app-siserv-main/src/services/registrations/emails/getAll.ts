import { AppDataSource } from '@/db/source'
import { TABCLI_EMAIL } from '@/db/tables/tabcli_email'

export interface IGetRegistrationEmail {
    nocli: number
    id_company?: string
    notipfre?: number
    isThirdParty?: boolean
}

export async function getAll(getEmails: IGetRegistrationEmail) {
    const { isThirdParty } = getEmails

    // if (isThirdParty) {
    const emailsRepository = AppDataSource.getRepository(TABCLI_EMAIL)
    const emails = await emailsRepository.find({
        where: {
            nocli: getEmails?.nocli,
            id_company: getEmails?.id_company,
        },
    })

    return emails ?? []
    // }
    // const { data } = await httpClient.post<IRegistrationEmail[]>(
    //     '/cadastros/emails/listar',
    //     getEmails
    // )

    // return data ?? []
}
