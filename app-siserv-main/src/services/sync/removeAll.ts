import { AppDataSource } from '@/db/source'
import { TABSYNC } from '@/db/tables/tabsync'

export async function removeAll() {
    try {
        const tabsyncRepo = AppDataSource.getRepository(TABSYNC)
        await tabsyncRepo.clear()
    } catch (error) {
        console.log(error)
        return []
    }
}
