import { AppDataSource } from '@/db/source'
import { TABSYNC } from '@/db/tables/tabsync'

export async function update(id: number, data: any) {
    try {
        const tabsyncRepo = AppDataSource.getRepository(TABSYNC)
        const data = await tabsyncRepo.find({
            where: {
                id,
            },
        })

        await tabsyncRepo.update({ id }, { data: JSON.stringify(data) })
    } catch (error) {
        console.log(error)
        return []
    }
}
