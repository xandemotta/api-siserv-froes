import { AppDataSource } from '@/db/source'
import { TABSYNC } from '@/db/tables/tabsync'

export async function getAll() {
    try {
        const data = await AppDataSource.getRepository(TABSYNC).find({
            where: [{ status: 'PENDING' }, { status: 'ERROR' }],
        })

        return data ?? []
    } catch (error) {
        console.log(error)
        return []
    }
}
