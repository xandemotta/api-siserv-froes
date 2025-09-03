import { siservAuth } from '../../services/siservAuth.js'

async function loginSiservAuth(req) {
    const { username, password } = req
    try {
        const result = await siservAuth.post('/sign-in', { username, password })
        return result?.data
    } catch (error) {
        console.log('loginSiservAuth(): ', error)
        return null
    }
}

export { loginSiservAuth }
