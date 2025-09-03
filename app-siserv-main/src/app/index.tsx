import clsx from 'clsx'
import { Image } from 'expo-image'
import { useEffect, useRef, useState } from 'react'
import {
    Animated,
    Easing,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    View,
} from 'react-native'
import { useMMKVString } from 'react-native-mmkv'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Menu } from '@/components/ui/menu'
import { Screen } from '@/components/ui/screen'
import { useThirdParty } from '@/contexts/third-party-context'
import { useAuth } from '@/hooks/useAuth'
import { storage } from '@/lib/mmkv/storage'
import {
    showErrorMessage,
    showSuccessMessage,
    showWarningMessage,
} from '@/lib/toast/toasts'
import { logoBlurHash } from '@/utils/constants/hashes'
import { PASSWORD, USERNAME } from '@/utils/constants/storage-keys'
import delay from '@/utils/helpers/delay'
import { useRouter } from 'expo-router'

interface Props {
    data?: any
}

export default function Auth({ data }: Props) {
    const { signIn, setSignedIn, isFetchingAccountInfo, signedIn } = useAuth()
    const { isThirdParty, setIsThirdParty } = useThirdParty()
    const { replace, push } = useRouter()

    const fadeAnim = useRef(new Animated.Value(0)).current
    const keyboardAnim = useRef(new Animated.Value(0)).current
    const [isLayoutMounted, setIsLayoutMounted] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [imageLoaded, setImageLoaded] = useState(false)
    const [isUser, setIsUser] = useState(false)

    const [username, setUsername] = useMMKVString(USERNAME, storage)
    const [password, setPassword] = useMMKVString(PASSWORD, storage)

    const missInformation =
        username === undefined ||
        username.length < 3 ||
        password === undefined ||
        password.length < 6

    useEffect(() => {
        // Marcando que o layout foi montado
        setIsLayoutMounted(true)
    }, [])

    async function handleLogin() {
        setIsThirdParty(false)
        if (signedIn) {
            showSuccessMessage('Você está logado!', 'Redirecionando...')
            return replace('/(drawer)/(tabs)')
        }

        if (missInformation) {
            return showWarningMessage(
                'Ainda faltam informações',
                'Usuário precisa ter no mínimo 3 e senha no mínimo 6 caracteres...'
            )
        }

        try {
            setIsLoading(true)
            await signIn(username, password)

            // if (data && !data?.isThirdParty) {
            //     await delay(2000)
            //     let dataJSON = JSON.stringify(data.data)
            //     push(`/${data?.route}/${dataJSON}`)
            // }
        } catch (error: any) {
            console.log(error.toString())
            if (error.message === 'Network Error') {
                showErrorMessage(
                    'Falha na comunicação',
                    'Verifique sua conexão e tente novamente...'
                )
            }

            if (error?.name === 'CanceledError') {
                showErrorMessage(
                    'Falha na comunicação',
                    `Tempo de requisição esgotado, tente novamente.`
                )
                console.log(error)
                return
            }

            if (error.response?.data?.errors === 'Invalid credentials.') {
                showWarningMessage(
                    'Não foi possível acessar',
                    `Motivo: Usuário ou senha inválidos...`
                )
                return
            }
            showErrorMessage(
                'Não foi possível acessar',
                `Por favor contate o suporte: ${error.toString()}`
            )
        } finally {
            setIsLoading(false)
        }
    }

    async function handleThirdPartyWithLink() {
        await delay(2000)
        setIsThirdParty(true)
        await delay(2000)
        let dataJSON = JSON.stringify(data.data)
        push(`/${data?.route}/${dataJSON}`)
    }

    async function handleUserWithLink() {
        if (signedIn) {
            await delay(2000)
            setIsUser(true)
            await delay(2000)
            let dataJSON = JSON.stringify(data.data)
            push(`/${data?.route}/${dataJSON}`)
            return
        }

        showWarningMessage(
            'Aguardando credenciais...',
            'Preencha usuário e senha para entrar.'
        )

        let elapsedTime = 0
        const interval = setInterval(async () => {
            elapsedTime += 500 // Checa a cada 500ms (meio segundo)
            if (elapsedTime >= 60000) {
                if (signedIn) {
                    clearInterval(interval)
                    return
                }
                clearInterval(interval)
                showErrorMessage(
                    'Tempo expirado!',
                    'Você não preencheu as credenciais a tempo.'
                )
            }
        }, 500)

        return interval
    }

    // async function handleSignUp() {
    //     push('/sign-up/')
    // }

    async function handleSingInThirdParty() {
        setSignedIn(true)
        replace('/(drawer)/(tabs)')
        setIsThirdParty(true)
    }

    //Login automatico
    useEffect(() => {
        //Login simples
        if (
            !isFetchingAccountInfo &&
            signedIn &&
            !isThirdParty &&
            !data &&
            isLayoutMounted
        ) {
            handleLogin()
        }

        //Login com link terceiro
        if (data && data?.isThirdParty === true && isLayoutMounted) {
            handleThirdPartyWithLink()
        }

        //Login com link usuario
        if (data && !data?.isThirdParty && isLayoutMounted) {
            console.log('handleUserWithLink() executing...')
            handleUserWithLink()
        }
    }, [data, isFetchingAccountInfo, signedIn, isLayoutMounted])

    useEffect(() => {
        if (data && data?.username?.length > 0 && data?.password?.length > 0) {
            setUsername(data?.username)
            setPassword(data?.password)
        }
    }, [data])

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 750,
            easing: Easing.ease,
            useNativeDriver: true,
        }).start(() => {
            Animated.timing(keyboardAnim, {
                toValue: 1,
                duration: 750,
                easing: Easing.ease,
                useNativeDriver: true,
            }).start()
        })
    }, [fadeAnim, keyboardAnim])

    useEffect(() => {
        //
    }, [isThirdParty])

    return (
        <Screen className="justify-center gap-4 bg-black">
            <Animated.View
                style={{
                    opacity: fadeAnim,
                    transform: [
                        {
                            translateY: fadeAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: [-50, 0], // Move from above the screen
                            }),
                        },
                    ],
                }}
            >
                {!imageLoaded && (
                    <Image
                        source={{ uri: logoBlurHash }} // Use a placeholder image here
                        style={{
                            width: 250,
                            height: 128,
                            resizeMode: 'contain',
                            alignSelf: 'center',
                        }}
                    />
                )}
                <Image
                    source={{
                        uri: 'https://www.mmsoftwares.com.br/assets/img/logo_minimalist.png',
                    }} // Actual image
                    style={{
                        width: 250,
                        height: 128,
                        resizeMode: 'contain',
                        alignSelf: 'center',
                    }}
                    cachePolicy={'disk'}
                    onLoad={() => setImageLoaded(true)} // Set image loaded to true when the image loads
                />

                <View className="flex-col items-center">
                    <Text className="mb-4 text-4xl text-center text-white font-title">
                        Siserv
                    </Text>

                    <Text className="text-center text-white font-body">
                        Logística simplificada, {'\n'}resultados amplificados
                    </Text>
                </View>
            </Animated.View>

            <Animated.View
                style={{
                    opacity: keyboardAnim,
                    transform: [
                        {
                            translateY: keyboardAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: [50, 0], // Move from below the screen
                            }),
                        },
                    ],
                }}
            >
                {!isUser ? (
                    <View className="flex-row items-center justify-center gap-4 mt-12">
                        <Menu
                            item={{
                                id: 15,
                                title: 'Usuário',
                                iconName: 'account',
                                notifications: 0,
                                // redirect: '/',
                                enabled: true,
                            }}
                            customFunction={() => setIsUser(true)}
                        />
                        <Menu
                            item={{
                                id: 15,
                                title: 'Terceiro',
                                iconName: 'account-group',
                                notifications: 0,
                                // redirect: '/',
                                enabled: true,
                            }}
                            customFunction={handleSingInThirdParty}
                        />
                    </View>
                ) : (
                    <KeyboardAvoidingView
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    >
                        <ScrollView>
                            <View className="gap-8">
                                <View className="gap-1">
                                    <Text className="text-white font-body">
                                        Usuário
                                    </Text>

                                    <Input>
                                        <Input.Field
                                            placeholder="12345678910"
                                            onChangeText={setUsername}
                                            autoCorrect={false}
                                            autoCapitalize="none"
                                            returnKeyType="next"
                                            enablesReturnKeyAutomatically
                                            value={username}
                                        />
                                    </Input>
                                </View>

                                <View className="gap-1">
                                    <Text className="text-white font-body">
                                        Senha
                                    </Text>

                                    <Input>
                                        <Input.Field
                                            placeholder="******"
                                            onChangeText={setPassword}
                                            secureTextEntry
                                            autoCapitalize="none"
                                            autoComplete="password"
                                            returnKeyType="done"
                                            enablesReturnKeyAutomatically
                                            onSubmitEditing={handleLogin}
                                            value={password}
                                        />
                                    </Input>
                                </View>

                                <View className="flex-row flex-1 gap-2">
                                    {/* <Button
                                        title={'Registrar'}
                                        // isDisabled={
                                        //     isFetchingAccountInfo || isLoading
                                        // }
                                        isDisabled={true}
                                        isLoading={
                                            isFetchingAccountInfo || isLoading
                                        }
                                        className={clsx(
                                            'flex-1 bg-zinc-700',
                                            {}
                                        )}
                                        onPress={handleSignUp}
                                    /> */}
                                    <Button
                                        title={
                                            isFetchingAccountInfo || isLoading
                                                ? 'Acessando...'
                                                : 'Acessar'
                                        }
                                        isDisabled={missInformation}
                                        isLoading={
                                            isFetchingAccountInfo || isLoading
                                        }
                                        className={clsx('flex-1', {
                                            'bg-green-700': !missInformation,
                                            'bg-red-700': missInformation,
                                        })}
                                        onPress={handleLogin}
                                    />
                                </View>
                                <Menu
                                    item={{
                                        id: 15,
                                        // title: 'Usuário',
                                        iconName: 'arrow-u-left-bottom',
                                        notifications: 0,
                                        // redirect: '/',
                                        enabled: true,
                                    }}
                                    size={0.75}
                                    customFunction={() => setIsUser(false)}
                                />
                            </View>
                        </ScrollView>
                    </KeyboardAvoidingView>
                )}
            </Animated.View>
        </Screen>
    )
}
