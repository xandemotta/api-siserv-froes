import axios from 'axios'

const baseURL = 'https://api-siserv-auth-f1qf.onrender.com'
// const baseURL = 'http://192.168.150.53:34000'

export const httpClient = axios.create({
    baseURL,
    // timeout: FIVE_SECONDS_IN_MILLISECONDS,
})
