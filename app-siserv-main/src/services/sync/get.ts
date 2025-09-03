import { AppDataSource } from '@/db/source'
import { TABSYNC } from '@/db/tables/tabsync'

export async function get(id: number) {
    try {
        const tabsyncRepo = AppDataSource.getRepository(TABSYNC)
        const data = await tabsyncRepo.find({
            where: {
                id,
            },
        })

        return data ?? {}
    } catch (error) {
        console.log(error)
        return {}
    }
}
