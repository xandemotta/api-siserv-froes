import axios from 'axios'

export const siservAuth = axios.create({
    baseURL: 'https://api-siserv-auth-f1qf.onrender.com',
})
