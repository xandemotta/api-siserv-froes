import { useQuery } from '@tanstack/react-query'

import { AppDataSource } from '@/db/source'
import { TABCLI_EMAIL } from '@/db/tables/tabcli_email'
import { TABUSER } from '@/db/tables/tabuser'
import { registrationsService } from '@/services/registrations'
import { IGetRegistrationEmail } from '@/services/registrations/emails/getAll'
import { IRegistrationEmail } from '@/types/entities/registration'
import { Not } from 'typeorm'

export function useRegistrationEmails(getEmails: IGetRegistrationEmail) {
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/cadastros/emails/listar', getEmails],
        queryFn: () => registrationsService.emails.getAll(getEmails),
    })

    const saveEmails = async (emails: IRegistrationEmail) => {
        try {
            const where = getEmails?.isThirdParty
                ? { third_party: true }
                : { access_token: Not(null) as unknown as string }
            const user = await AppDataSource.getRepository(TABUSER).findOne({
                where,
                order: {
                    last_login: 'DESC',
                },
            })
            const emailsRepository = AppDataSource.getRepository(TABCLI_EMAIL)
            const result: any = await emailsRepository.find({
                where: {
                    nocli: emails?.nocli,
                    id_company: emails?.id_company,
                    notipfre: emails?.notipfre,
                },
            })

            if (result.length == 0 || !result[0]?.nocli) {
                try {
                    let emailToSave = emails
                    emailToSave['id_user'] = user?.id_user

                    const newEmail = new TABCLI_EMAIL()
                    Object.assign(newEmail, emailToSave)

                    const saveResult = await emailsRepository.save(newEmail)
                    return saveResult
                } catch (error) {
                    console.log('saveEmails: ', 'Failed.')
                    console.log(error)
                }
            }

            return result

            // else {
            //     console.log('saveEmails: ', 'Updating...')
            //     await updateTravel(travel)
            // }
        } catch (error) {
            console.log(error)
        }
    }

    return {
        registrationEmails: data ?? [],
        refetchRegistrationEmails: refetch,
        isFetchingRegistrationEmails: isFetching,
        isErrorRegistrationEmails: isError,
        isLoadingRegistrationEmails: isLoading,

        saveEmails,
    }
}
