import axios from 'axios'

import { FIVE_SECONDS_IN_MILLISECONDS } from '@/utils/constants/stale-time'

const baseURL = 'http://mmsoftwares.ddns.net:4324'
// const baseURL = 'http://192.168.15.48:4324'

export const uploadHttpClient = axios.create({
    baseURL,
    timeout: FIVE_SECONDS_IN_MILLISECONDS,
})
