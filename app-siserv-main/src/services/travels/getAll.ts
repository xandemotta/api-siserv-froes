import { AppDataSource } from '@/db/source'
import { TABUSER } from '@/db/tables/tabuser'
import { TABVIAGEM } from '@/db/tables/tabviagem'
import { Not } from 'typeorm'

interface IGetTravels {
    cpf_motorista?: string
    isThirdParty?: boolean
}

export async function getAll({ cpf_motorista, isThirdParty }: IGetTravels) {
    // if (isThirdParty) {

    const where = isThirdParty
        ? { third_party: true }
        : { access_token: Not(null) as unknown as string }
    const user = await AppDataSource.getRepository(TABUSER).findOne({
        where,
        order: {
            last_login: 'DESC',
        },
    })

    const travelsRepository = AppDataSource.getRepository(TABVIAGEM)
    const travels = await travelsRepository.find({
        where: {
            id_user: user?.id_user,
        },
    })
    const sortedTravels = travels.sort((a, b) => b.id - a.id)

    return sortedTravels ?? []
    // }

    // const cpf_valid = isValidCPF(cpf_motorista)

    // const cpf = cpf_valid ? formatCpf(cpf_motorista) : null

    // const { data } = await httpClient.post('/viagem/listarViagens', {
    //     cpf_motorista: cpf,
    // })

    // return data
}
