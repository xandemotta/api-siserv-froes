import { useLocalSearchParams } from 'expo-router'
import Auth from '..'

//Aqui vai servir para autenticar por link externo (deep link) automaticamente
//Como por exemplo motoristas terceiros
//Utilizo o Auth como componente pra sempre ter apenas uma tela de autenticação pra ser alterada para ambos os casos

export default function SignIn() {
    const { 'sign-in': signIn }: any = useLocalSearchParams()
    const _signIn: any = JSON.parse(signIn)
    const data: any = _signIn
    const route = _signIn.route
    const signInData = {
        isThirdParty: data?.frota !== 'T',
        route,
        data,
    }

    console.log({
        signInData: {
            isThirdParty: data?.frota !== 'T',
        },
    })

    return <Auth data={signInData} />
}
