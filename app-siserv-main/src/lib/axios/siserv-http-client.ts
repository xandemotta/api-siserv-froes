import axios from 'axios'

// import { IAccountInfoResponse } from '@/types/entities/auth'
import { FIVE_SECONDS_IN_MILLISECONDS } from '@/utils/constants/stale-time'
// import { ACCOUNT_INFO } from '@/utils/constants/storage-keys'
// import { getItem } from '../mmkv/storage'

// const accountInfo = getItem<IAccountInfoResponse | null>(ACCOUNT_INFO)

// const baseURL = accountInfo
//     ? accountInfo?.user.company.apiUrl
//     : 'http://mmsoftwares.ddns.net:19000'

export const siservHttpClient = axios.create({
    // baseURL,
    timeout: FIVE_SECONDS_IN_MILLISECONDS,
})
