import { AppDataSource } from '@/db/source'
import { TABUSER } from '@/db/tables/tabuser'
import { Not } from 'typeorm'

export async function get(isThirdParty: boolean): Promise<any | null> {
    const where = isThirdParty
        ? { third_party: true }
        : { access_token: Not(null) as unknown as string }
    const user = await AppDataSource.getRepository(TABUSER).findOne({
        where,
        order: {
            last_login: 'DESC',
        },
    })

    return user ?? {}
}
