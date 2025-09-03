import { useQuery } from '@tanstack/react-query'
import { useRouter } from 'expo-router'
import {
    createContext,
    useCallback,
    useEffect,
    useLayoutEffect,
    useState,
} from 'react'

import { AppDataSource } from '@/db/source'
import { TABUSER } from '@/db/tables/tabuser'
import { httpClient } from '@/lib/axios/http-client'
import { storage } from '@/lib/mmkv/storage'
import { queryClient } from '@/lib/react-query/query-client'
import { showSuccessMessage, showWarningMessage } from '@/lib/toast/toasts'
import { authService } from '@/services/auth'
import { IAccountInfoResponse, User } from '@/types/entities/auth'
import {
    FIVE_DAYS_IN_MILLISECONDS,
    FOUR_HOURS_IN_MILLISECONDS,
} from '@/utils/constants/stale-time'
import {
    ACCESS_TOKEN,
    ACCOUNT_INFO,
    REFRESH_TOKEN,
} from '@/utils/constants/storage-keys'
import { dateInFirebirdWithMinutes } from '@/utils/formatters/date-in-firebird'
import { formatDateTime } from '@/utils/formatters/format-date-time'
import { Not } from 'typeorm'
import { useThirdParty } from './third-party-context'

interface IAuthContextValue {
    signedIn: boolean
    setSignedIn: (signedIn: boolean) => void
    signIn(username: string, password: string): Promise<void>
    signOut(): void
    getLocalUser(): Promise<any | null>
    accountInfo: IAccountInfoResponse | undefined
    refetchAccountInfo(): any
    logVehicles(): Promise<void>
    isFetchingAccountInfo: boolean
    isErrorAccountInfo: boolean
}

export const AuthContext = createContext({} as IAuthContextValue)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const { replace } = useRouter()
    const { isThirdParty } = useThirdParty()

    const [signedIn, setSignedIn] = useState(() => {
        if (isThirdParty) {
            console.log(
                'AuthProvider: ',
                'isThirdParty at useState: ',
                isThirdParty
            )
            return true
        }
        return (
            !!storage.getString(ACCESS_TOKEN) &&
            !!storage.getString(REFRESH_TOKEN)
        )
    })

    const {
        data: accountInfo,
        refetch: refetchAccountInfo,
        isFetching: isFetchingAccountInfo,
        isSuccess,
        isError: isErrorAccountInfo,
    } = useQuery({
        queryKey: ['/account-info'],

        queryFn: () => authService.accountInfo(),

        enabled: !!signedIn,

        staleTime: FOUR_HOURS_IN_MILLISECONDS,
    })

    useLayoutEffect(() => {
        if (!isThirdParty) {
            const interceptorId = httpClient.interceptors.request.use(
                (config) => {
                    const accessToken = storage.getString(ACCESS_TOKEN)

                    if (accessToken) {
                        config.headers.set(
                            'Authorization',
                            `Bearer ${accessToken}`
                        )
                    }

                    return config
                }
            )

            return () => {
                httpClient.interceptors.request.eject(interceptorId)
            }
        }
    }, [])

    useLayoutEffect(() => {
        if (!isThirdParty) {
            const interceptorId = httpClient.interceptors.response.use(
                (response) => response,
                async (error) => {
                    const originalRequest = error.config

                    const refreshToken = storage.getString(REFRESH_TOKEN)

                    if (originalRequest.url === '/refresh-token') {
                        setSignedIn(false)

                        storage.clearAll()

                        return Promise.reject(error)
                    }

                    if (error.response?.status !== 401 || !refreshToken) {
                        return Promise.reject(error)
                    }

                    const { accessToken, refreshToken: newRefreshToken } =
                        await authService.refreshToken(refreshToken)

                    storage.set(ACCESS_TOKEN, accessToken)

                    storage.set(REFRESH_TOKEN, newRefreshToken)

                    return httpClient(originalRequest)
                }
            )

            return () => {
                httpClient.interceptors.response.eject(interceptorId)
            }
        }
    }, [])

    useLayoutEffect(() => {
        if (!signedIn) {
            const isLocalTokenValid = async () => {
                const result = await handleLocalUserToken()

                if (result) {
                    setSignedIn(true)
                }

                setSignedIn(false)
                return result
            }

            isLocalTokenValid()
        }
    }, [])

    useLayoutEffect(() => {
        if (isErrorAccountInfo && !isThirdParty) {
            showWarningMessage('Sua sessão expirou', 'Faça o login novamente')
            signOut()
        }
    }, [isErrorAccountInfo, isThirdParty])

    useEffect(() => {
        if (isThirdParty) {
            setSignedIn(true)
            replace('/(drawer)/(tabs)')
        }
    }, [isThirdParty])

    const signOut = useCallback(() => {
        replace('/')
        queryClient.removeQueries()
        queryClient.invalidateQueries()
        queryClient.clear()

        storage.clearAll()

        handleLocalUserClear()

        setSignedIn(false)
    }, [])

    const signIn = useCallback(async (username: string, password: string) => {
        if (isThirdParty) {
            console.log('AuthProvider: ', 'isThirdParty: ', isThirdParty)
            return
        }

        const { accessToken, refreshToken, account } = await authService.signIn(
            {
                username,
                password,
            }
        )
        showSuccessMessage(
            'Seja bem vindo (a)!',
            'Você será redirecionado (a)...'
        )
        storage.set(ACCESS_TOKEN, accessToken)
        storage.set(REFRESH_TOKEN, refreshToken)
        storage.set(ACCOUNT_INFO, JSON.stringify(account))

        await handleLocalUser(account, accessToken)

        setSignedIn(true)
        replace('/(drawer)/(tabs)')
    }, [])

    const getLocalUser = async () => {
        try {
            const where = isThirdParty
                ? { third_party: true }
                : { access_token: Not(null) as unknown as string }
            const user = await AppDataSource.getRepository(TABUSER).findOne({
                where,
                order: {
                    last_login: 'DESC',
                },
            })

            return user
        } catch (error) {
            console.log('AuthProvider: getLocalUser()', error)
            return null
        }
    }

    const handleLocalUserToken = async () => {
        try {
            const tabUserRepository = AppDataSource.getRepository(TABUSER)
            const existingUser = await tabUserRepository.findOne({
                where: {
                    id_user: Not(null) as unknown as string,
                    third_party: false || null,
                    access_token: Not(null) as unknown as string,
                },
                order: {
                    last_login: 'DESC',
                },
            })

            console.log('AuthProvider: ', 'existing user: ', existingUser)

            if (!existingUser) {
                console.log('AuthProvider: ', 'Usuario nao encontrado')
                return false
            }

            const today = new Date()
            const todayTimeStamp = today.getTime()
            const lastLogin = new Date(existingUser?.last_login)
            const lastLoginTimeStamp = lastLogin?.getTime()

            if (
                lastLogin &&
                todayTimeStamp - lastLoginTimeStamp > FIVE_DAYS_IN_MILLISECONDS
            ) {
                console.log('AuthProvider: ', 'Token expirado')
                return false
            }

            return true
        } catch (error) {
            console.log('AuthProvider: ', error)
            return false
        }
    }

    const handleLocalUser = async (account: User, accessToken: string) => {
        try {
            if (account?.userType !== 'DRIVER') return

            const tabUserRepository = AppDataSource.getRepository(TABUSER)
            const existingUser = await tabUserRepository.findOne({
                where: {
                    id_user: account?.id,
                    third_party: false || null,
                },
                order: {
                    last_login: 'DESC',
                },
            })
            const today = new Date()
            const last_login = today.toISOString()

            const user = {
                id_user: account?.id,
                name: account?.name || 'Usuário',
                cpf: account?.cpf || null,
                user_type: account?.userType || 'USER',
                third_party: false,
                access_token: accessToken,
                last_login,
            }

            if (!existingUser) {
                const newUser = tabUserRepository.create(user)

                await tabUserRepository.save(newUser)
                console.log('AuthProvider: New user created:', newUser)
            }

            await tabUserRepository.update({ id_user: account?.id }, user)
        } catch (error) {
            console.log('AuthProvider: ', error)
        }
    }

    const handleLocalUserClear = async () => {
        try {
            const tabUserRepository = AppDataSource.getRepository(TABUSER)
            const loggedInUser = await tabUserRepository.find({
                where: {
                    access_token: Not(null) as unknown as string,
                },
            })

            await Promise.all(
                loggedInUser.map(async (user) => {
                    await tabUserRepository.update(
                        { id_user: user?.id_user },
                        { access_token: null, last_login: null }
                    )
                })
            )

            console.log('AuthProvider: access_token cleared!')
        } catch (error) {
            console.log('AuthProvider: handleLocalUserClear()', error)
        }
    }

    const logVehicles = async () => {
        try {
            const vehicles = accountInfo?.user?.vehicles ?? []
            const username = accountInfo?.user?.username

            const vehicleTypesToLog = ['TRACAO', 'REBOQUE', 'REBOQUE2']

            const logs = await Promise.all(
                vehicleTypesToLog.map(async (vehicleType) => {
                    const vehicle = vehicles.find(
                        (v: any) => v.vehicleType === vehicleType
                    )

                    if (!vehicle) {
                        return {
                            plate: '',
                            cpfmot: username,
                            tipo: vehicleType,
                            datalogin: dateInFirebirdWithMinutes(new Date()),
                            success: false,
                            error: 'Vehicle not found',
                        }
                    }

                    try {
                        const result = await authService.logVehicle({
                            placa: vehicle.plate,
                            cpfmot: username ? username : '',
                            tipo: vehicle.vehicleType,
                            datalogin: dateInFirebirdWithMinutes(new Date()),
                        })
                        return {
                            plate: vehicle.plate,
                            cpfmot: username,
                            tipo: vehicle.vehicleType,
                            datalogin: dateInFirebirdWithMinutes(new Date()),
                            success: result.placa ? true : false,
                        }
                    } catch (error: any) {
                        return {
                            plate: vehicle.plate,
                            cpfmot: username,
                            tipo: vehicle.vehicleType,
                            datalogin: formatDateTime(new Date()) as string,
                            success: false,
                            error: error.response.data
                                ? error.response.data
                                : error.toString(),
                        }
                    }
                })
            )
        } catch (error: any) {
            console.log(error.toString())
        }
    }

    // useLayoutEffect(() => {
    //     if (isSuccess && accountInfo) {
    //         storage.set(ACCOUNT_INFO, JSON.stringify(accountInfo))

    //         setSignedIn(true)
    //     }
    // }, [isSuccess, accountInfo])

    const value: IAuthContextValue = {
        signedIn: isThirdParty ? signedIn : signedIn && isSuccess,
        setSignedIn,
        signIn,
        signOut,
        accountInfo,
        getLocalUser,
        refetchAccountInfo,
        logVehicles,
        isFetchingAccountInfo,
        isErrorAccountInfo,
    }

    // if (isThirdParty) {
    //     return <>{children}</>
    // }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
