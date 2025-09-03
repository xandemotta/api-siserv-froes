import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Screen } from '@/components/ui/screen'
import { Image } from 'expo-image'
import {
    Animated,
    Easing,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'
import { logoBlurHash } from '@/utils/constants/hashes'
import clsx from 'clsx'
import { useEffect, useRef, useState } from 'react'
import { colors } from '@/styles/colors'
import { OptionsModal } from '@/components/ui/options-modal'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'

export default function SignUp() {
    const { push } = useRouter()

    const fadeAnim = useRef(new Animated.Value(0)).current
    const keyboardAnim = useRef(new Animated.Value(0)).current
    const [isLoading, setIsLoading] = useState(false)
    const [imageLoaded, setImageLoaded] = useState(false)

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [isOptionsModalVisible, setIsOptionsModalVisible] = useState(false)

    const [docData, setDocData] = useState<any>({})
    const documentOptions = ['Usuário', 'Motorista', 'Armazém', 'Depot']

    function options() {
        return documentOptions
    }

    function setSelectedOption(value: string) {
        let newDocData = {
            ...docData,
        }
        newDocData.docType = value
        setDocData(newDocData)
    }

    const missInformation =
        username === undefined ||
        username.length < 3 ||
        password === undefined ||
        password.length < 6

    useEffect(() => {
        // Animate logo fade-in
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 1500, // duration of the fade in for the logo
            easing: (t) => t * (2 - t), // easing function for a smooth transition
            useNativeDriver: true,
        }).start(() => {
            // Once the logo animation completes, animate the KeyboardAvoidingView
            Animated.timing(keyboardAnim, {
                toValue: 1,
                duration: 1500, // duration of the fade in for the KeyboardAvoidingView
                easing: (t) => t * (2 - t), // easing function for a smooth transition
                useNativeDriver: true,
            }).start()
        })
    }, [fadeAnim, keyboardAnim])

    return (
        <Screen className="justify-center gap-4 bg-black">
            <View className="justify-between flex-1 mt-12 mb-8">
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
                        onLoad={() => setImageLoaded(true)} // Set image loaded to true when the image loads
                    />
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
                    <KeyboardAvoidingView
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    >
                        <ScrollView>
                            <View className="gap-8">
                                <View className="gap-1">
                                    <Text className="text-white font-body">
                                        Nome
                                    </Text>

                                    <Input>
                                        <Input.Field
                                            placeholder="Nome Sobrenome"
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

                                <View className="flex-row justify-between flex-1 gap-2">
                                    <View className="flex-1 gap-1">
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
                                                // onSubmitEditing={handleLogin}
                                                value={password}
                                            />
                                        </Input>
                                    </View>

                                    <View className="flex-1 gap-1">
                                        <Text className="text-white font-body">
                                            Confirmar Senha
                                        </Text>

                                        <Input>
                                            <Input.Field
                                                placeholder="******"
                                                onChangeText={setPassword}
                                                secureTextEntry
                                                autoCapitalize="none"
                                                // autoComplete="confirmPassword"
                                                returnKeyType="done"
                                                enablesReturnKeyAutomatically
                                                // onSubmitEditing={handleLogin}
                                                value={confirmPassword}
                                            />
                                        </Input>
                                    </View>
                                </View>

                                <View className="flex-row justify-between flex-1 gap-2">
                                    <View className="flex-1 gap-1">
                                        <View className="flex-row">
                                            <Text className="text-white font-body">
                                                Tipo Usuário{' '}
                                            </Text>

                                            <Text className="text-red-500 font-body">
                                                *
                                            </Text>
                                        </View>

                                        <TouchableOpacity
                                            onPress={() =>
                                                setIsOptionsModalVisible(
                                                    !isOptionsModalVisible
                                                )
                                            }
                                        >
                                            <Input>
                                                <Input.Field
                                                    editable={false}
                                                    maxLength={20}
                                                    autoCapitalize="none"
                                                    returnKeyType="done"
                                                    enablesReturnKeyAutomatically
                                                    cursorColor={
                                                        colors.primary[600]
                                                    }
                                                    textAlignVertical="top"
                                                    // value={docData.docType}
                                                />

                                                {/* Doc Type Options */}
                                                <OptionsModal
                                                    options={options}
                                                    setSelectedOption={
                                                        setSelectedOption
                                                    }
                                                    isOptionsModalVisible={
                                                        isOptionsModalVisible
                                                    }
                                                    handleOptionsModalVisible={
                                                        setIsOptionsModalVisible
                                                    }
                                                />

                                                <MaterialCommunityIcons
                                                    name="chevron-down"
                                                    size={22}
                                                    color={colors.white}
                                                />
                                            </Input>
                                        </TouchableOpacity>
                                    </View>

                                    <View className="flex-1 gap-1">
                                        <View className="flex-row">
                                            <Text className="text-white font-body">
                                                Nº{' '}
                                            </Text>

                                            <Text className="text-red-500 font-body">
                                                *
                                            </Text>
                                        </View>

                                        <Input>
                                            <Input.Field
                                                editable={true}
                                                onChangeText={(value) => {
                                                    let newDocData = {
                                                        ...docData,
                                                    }
                                                    newDocData.docNumber = value

                                                    setDocData(newDocData)
                                                }}
                                                autoCorrect={false}
                                                autoCapitalize="characters"
                                                returnKeyType="next"
                                                enablesReturnKeyAutomatically
                                                maxLength={20}
                                                value={
                                                    docData &&
                                                    (docData.docNumber !==
                                                        null ||
                                                        docData.docNumber !==
                                                            undefined)
                                                        ? docData.docNumber
                                                        : ''
                                                }
                                            />
                                        </Input>
                                    </View>
                                </View>

                                <View className="flex-row flex-1 gap-2">
                                    <Button
                                        title={'Cancelar'}
                                        // isDisabled={isFetchingAccountInfo || isLoading}
                                        // isLoading={isFetchingAccountInfo || isLoading}
                                        className={clsx(
                                            'flex-1 bg-red-900',
                                            {}
                                        )}
                                        // onPress={}
                                    />
                                    <Button
                                        title={'Registrar'}
                                        isDisabled={missInformation}
                                        // isLoading={isFetchingAccountInfo || isLoading}
                                        className={clsx('flex-1', {
                                            'bg-green-700': !missInformation,
                                            'bg-zinc-700': missInformation,
                                        })}
                                        // onPress={handleLogin}
                                    />
                                </View>
                            </View>
                        </ScrollView>
                    </KeyboardAvoidingView>
                </Animated.View>
            </View>
        </Screen>
    )
}
