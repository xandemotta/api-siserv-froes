import { githubClient } from '@/lib/axios/github-client'

export async function getAll() {
    const { data } = await githubClient.get('/app-siserv/releases')

    console.log({ data })

    return data ?? []
}
