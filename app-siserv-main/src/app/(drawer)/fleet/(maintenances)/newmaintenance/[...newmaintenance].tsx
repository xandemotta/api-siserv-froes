import { Stack, router, useLocalSearchParams, useRouter } from 'expo-router'
import React, { useEffect, useState } from 'react'
import { Screen } from '@/components/ui/screen'
import { MaintenanceImagesList } from '@/components/maintenance/maintenance-image-list'
import {
    Dimensions,
    TouchableOpacity,
    StyleSheet,
    TextInput,
    View,
} from 'react-native'
import { Button } from '@/components/ui/button'
import clsx from 'clsx'
import { useMaintenanceImagesController } from '@/controllers/maintenances/use-maintenance-images-controller'
import { Input } from '@/components/ui/input'
import { KeyboardAvoidingView } from 'react-native'
import { ScrollView } from 'react-native'
import { Text } from 'react-native'
import { Platform } from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { colors } from '@/styles/colors'
import { Picker } from '@react-native-picker/picker'
import { MaintenancePlateOptionsModal } from '@/components/maintenance/maintenance-plate-options-modal'
import { useMaintenancePlateOptions } from '@/hooks/maintenances/use-maintenance-plate-options'
import {
    IMaintenance,
    IMaintenanceInsert,
    IMaintenanceWithImagesInsert,
} from '@/types/entities/maintenance'
import { useAuth } from '@/hooks/useAuth'
import { dateInFirebird } from '@/utils/formatters/date-in-firebird'
import { useMaintenancesController } from '@/controllers/maintenances/use-maintenances-controller'
import { formatDate, formatDateISO } from '@/utils/formatters/format-date'
import { showErrorMessage } from '@/lib/toast/toasts'
import { SafeScreen } from '@/components/ui/safe-screen'
import { formatDateToSQL } from '@/utils/formatters/format-date-time'
import { MaintenanceRiskOptionsModal } from '@/components/maintenance/maintenance-risk-options-modal'
import { Camera } from 'react-native-vision-camera'
import { SafeScreenY } from '@/components/ui/safe-screen-y'

export default function NewMaintenance() {
    const { replace, push } = useRouter()
    const { accountInfo } = useAuth()
    const [screenWidth, setScreenWidth] = useState(
        Dimensions.get('window').width
    )
    const [stretchFix, setStretchFix] = useState(0)
    const [plateOptionsMMKV, setPlateOptionsMMKV] = useMaintenancePlateOptions()
    const [isPendingSendMaintenace, setIsPendingSendMaintenace] =
        useState(false)

    const [selectedPlate, setSelectedPlate] = useState(
        accountInfo?.user?.userType == 'DRIVER'
            ? accountInfo?.user?.vehicles.find(
                  (vehicle) => vehicle.vehicleType == 'TRACAO'
              ).plate
            : ''
    )
    const [selectedRisk, setSelectedRisk] = useState('')
    const [description, setDescription] = useState('')

    const [
        isMaintenancePlateOptionsModalVisible,
        setIsMaintenancePlateOptionsModalVisible,
    ] = useState(false)
    const [
        isMaintenanceRiskOptionsModalVisible,
        setIsMaintenanceRiskOptionsModalVisible,
    ] = useState(false)

    const {
        images,
        openCamera,
        openGallery,
        sendImages,
        deleteSentImages,
        camera,
        device,
        active,
        setActive,
        takePicture,
        isOpenCamera,
        setIsOpenCamera,
        isPictureTaken,
        setIsPictureTaken,
        hasPermission,
    } = useMaintenanceImagesController()

    const {
        insertMaintenanceWithImagesMutateAsync,
        isErrorInsertMaintenanceWithImages,
        isPendingInsertMaintenanceWithImages,
        isSuccessInsertMaintenanceWithImages,
    } = useMaintenancesController()

    async function sendMaintenance() {
        setIsPendingSendMaintenace(true)
        try {
            const maintenanceImagesResponse = await sendImages()

            if (maintenanceImagesResponse?.error === true) {
                setIsPendingSendMaintenace(false)
                return
            }
            const imagesUploaded = maintenanceImagesResponse?.images
            const date = new Date()
            const dateFirebird = formatDateToSQL(date)
            const maintenance: IMaintenanceWithImagesInsert = {
                placa: selectedPlate,
                descricao: description,
                risco: selectedRisk,
                cpfmot: accountInfo?.user.cpf,
                datareg: dateFirebird,
                imagens: imagesUploaded.map((imagem: any) => {
                    return { imagem: imagem.imagem }
                }),
            }

            console.log({
                placa: selectedPlate,
                descricao: description,
                risco: selectedRisk,
                cpfmot: accountInfo?.user.cpf,
                datareg: dateFirebird,
                imagens: imagesUploaded.map((imagem: any) => {
                    return { imagem: imagem.imagem }
                }),
            })

            const insertMaintenanceResponse =
                await insertMaintenanceWithImagesMutateAsync(maintenance)

            if (isErrorInsertMaintenanceWithImages) {
                setIsPendingSendMaintenace(false)
                return
            }

            if (
                !insertMaintenanceResponse ||
                !insertMaintenanceResponse.nosolicmanut
            ) {
                setIsPendingSendMaintenace(false)
                return
            }

            deleteSentImages()
            setIsPendingSendMaintenace(false)
            push('/(drawer)/fleet/(maintenances)/(tabs)/maintenance-pending')

            replace('/(drawer)/fleet/(maintenances)/(tabs)/maintenance-pending')
        } catch (error: any) {
            setIsPendingSendMaintenace(false)
            console.log('sendMaintenance', { error: error.toString() })
            return
        }
    }

    function plateOptions() {
        return JSON.parse(plateOptionsMMKV)
    }

    function riskOptions() {
        const options = ['Leve', 'Moderado', 'Grave']
        return options
    }

    function setPlateOptions(plateOption: string) {
        const plates: string[] = plateOptions()
        if (plateOption.length < 7) {
            return JSON.stringify(plates)
        }
        if (plates.includes(plateOption)) {
            return JSON.stringify(plates)
        }
        plates.push(plateOption)
        setPlateOptionsMMKV(JSON.stringify(plates))
    }

    function deletePlateOption(plateOption: string) {
        const plates: string[] = plateOptions()
        if (!plates.includes(plateOption)) {
            return JSON.stringify(plates)
        }
        const newPlates = plates.filter(
            (option: string) => option !== plateOption
        )
        setPlateOptionsMMKV(JSON.stringify(newPlates))
    }

    const imagesData = JSON.parse(images)

    if (isOpenCamera) {
        return (
            <SafeScreenY>
                {/* <Stack.Screen
                    options={{
                        headerShown: true,
                        headerTitle: 'Nova solicitação',
                    }}
                /> */}
                <View>
                    {!hasPermission ? (
                        <View className="items-center justify-center h-full gap-8 m-4">
                            <MaterialCommunityIcons
                                name="camera-off"
                                size={42}
                                color={colors.white}
                            />

                            <Text className="text-xl text-white font-title">
                                Não foi permitido o uso da câmera, por gentileza
                                tente novamente
                            </Text>

                            <TouchableOpacity
                                className="absolute top-0 left-0 items-center justify-center w-12 h-12 p-2 rounded-full bg-slate-100"
                                onPress={() => {
                                    setStretchFix(0)
                                    setActive(false)
                                    setIsOpenCamera(false)
                                    setIsPictureTaken(false)
                                }}
                            >
                                <MaterialCommunityIcons
                                    name="arrow-left"
                                    size={20}
                                />
                            </TouchableOpacity>

                            <Button
                                title="Permitir o uso da câmera"
                                className="bg-green-600"
                                onPress={async () => {
                                    await Camera.requestCameraPermission()
                                }}
                            />
                        </View>
                    ) : device && hasPermission ? (
                        <View
                            className="items-center justify-end h-full min-w-full"
                            // style={StyleSheet.absoluteFillObject}
                        >
                            <Camera
                                ref={camera}
                                photo={true}
                                isActive={active}
                                device={device}
                                style={{
                                    ...StyleSheet.absoluteFillObject,
                                    width: screenWidth - 1 + stretchFix,
                                }}
                                onInitialized={() => setStretchFix(1)}
                            />
                            {isPictureTaken ? (
                                <TouchableOpacity
                                    className="p-4"
                                    onPress={() => {
                                        setStretchFix(0)
                                        setActive(false)
                                        setIsOpenCamera(false)
                                        setIsPictureTaken(false)
                                    }}
                                >
                                    <View className="items-center justify-center w-20 h-20 mb-8 bg-green-600 rounded-full opacity-80">
                                        <MaterialCommunityIcons
                                            name="check"
                                            size={30}
                                            color={colors.white}
                                        />
                                    </View>
                                </TouchableOpacity>
                            ) : !isPictureTaken ? (
                                <TouchableOpacity
                                    onPress={() => {
                                        setActive(false)
                                        takePicture()
                                    }}
                                >
                                    <View className="items-center justify-center w-20 h-20 mb-8 bg-red-600 rounded-full opacity-80">
                                        <MaterialCommunityIcons
                                            name="camera"
                                            size={30}
                                            color={colors.white}
                                        />
                                    </View>
                                </TouchableOpacity>
                            ) : null}
                        </View>
                    ) : (
                        <View className="items-center justify-center">
                            <Text className="font-bold text-white">
                                Não foi possível encontrar a Câmera, tente
                                novamente
                            </Text>
                        </View>
                    )}
                </View>
            </SafeScreenY>
        )
    }

    return (
        <>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: 'Nova solicitação',
                    headerLeft: () => (
                        <View className="items-center justify-center m-4">
                            <TouchableOpacity
                                onPress={() => {
                                    router.back()
                                }}
                            >
                                <MaterialCommunityIcons
                                    name="arrow-left"
                                    size={30}
                                    color={colors.white}
                                />
                            </TouchableOpacity>
                        </View>
                    ),
                }}
            />

            <Screen>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                >
                    <ScrollView>
                        <View className="gap-8">
                            <View className="gap-1">
                                <Text className="text-white font-body">
                                    Placa
                                </Text>

                                <Input>
                                    <Input.Field
                                        editable={true}
                                        placeholder="AAA1234"
                                        onBlur={() =>
                                            setPlateOptions(selectedPlate)
                                        }
                                        onChangeText={setSelectedPlate}
                                        autoCorrect={false}
                                        autoCapitalize="characters"
                                        returnKeyType="next"
                                        enablesReturnKeyAutomatically
                                        maxLength={8}
                                        value={selectedPlate}
                                    />

                                    <TouchableOpacity
                                        onPress={() =>
                                            setIsMaintenancePlateOptionsModalVisible(
                                                !isMaintenancePlateOptionsModalVisible
                                            )
                                        }
                                    >
                                        <MaterialCommunityIcons
                                            name="menu"
                                            size={22}
                                            color={colors.white}
                                        />
                                    </TouchableOpacity>

                                    <MaintenancePlateOptionsModal
                                        plateOptions={plateOptions}
                                        setPlateOptions={setPlateOptions}
                                        setSelectedPlate={setSelectedPlate}
                                        deletePlateOption={deletePlateOption}
                                        isMaintenancePlateOptionsModalVisible={
                                            isMaintenancePlateOptionsModalVisible
                                        }
                                        handleIsMaintenancePlateOptionsModalVisible={
                                            setIsMaintenancePlateOptionsModalVisible
                                        }
                                    />
                                </Input>
                            </View>

                            <View className="gap-1">
                                <Text className="text-white font-body">
                                    Grau de risco
                                </Text>

                                <Input>
                                    <Input.Field
                                        editable={true}
                                        placeholder="Leve"
                                        onChangeText={setSelectedRisk}
                                        autoCorrect={false}
                                        autoCapitalize="characters"
                                        returnKeyType="next"
                                        enablesReturnKeyAutomatically
                                        // maxLength={8}
                                        value={selectedRisk}
                                    />

                                    <TouchableOpacity
                                        onPress={() =>
                                            setIsMaintenanceRiskOptionsModalVisible(
                                                !isMaintenanceRiskOptionsModalVisible
                                            )
                                        }
                                    >
                                        <MaterialCommunityIcons
                                            name="menu"
                                            size={22}
                                            color={colors.white}
                                        />
                                    </TouchableOpacity>

                                    <MaintenanceRiskOptionsModal
                                        riskOptions={riskOptions}
                                        // setRiskOptions={setRiskOptions}
                                        setSelectedRisk={setSelectedRisk}
                                        isMaintenanceRiskOptionsModalVisible={
                                            isMaintenanceRiskOptionsModalVisible
                                        }
                                        handleIsMaintenanceRiskOptionsModalVisible={
                                            setIsMaintenanceRiskOptionsModalVisible
                                        }
                                    />
                                </Input>
                            </View>

                            <View className="gap-1">
                                <Text className="text-white font-body">
                                    Descrição
                                </Text>

                                <View className="rounded-lg bg-zinc-900">
                                    <TextInput
                                        className="p-4 text-base font-normal text-white "
                                        multiline
                                        numberOfLines={3}
                                        maxLength={100}
                                        onChangeText={setDescription}
                                        value={description}
                                        autoCapitalize="none"
                                        returnKeyType="done"
                                        enablesReturnKeyAutomatically
                                        cursorColor={colors.primary[600]}
                                        textAlignVertical="top"
                                    />
                                </View>
                            </View>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>

                {/* <View className="flex-1 gap-4"> */}
                <View className="justify-end flex-1 gap-4">
                    <View className="flex-1">
                        <MaintenanceImagesList
                            images={imagesData}
                            loading={
                                isPendingInsertMaintenanceWithImages ||
                                isPendingSendMaintenace
                            }
                            // maintenance={_maintenance}
                        />
                    </View>

                    {/* <View className="flex-row justify-between "> */}
                    <View className="flex-row items-end justify-between flex-1 gap-2 ">
                        <Button
                            title="Câmera"
                            icon="camera-outline"
                            className="flex-col flex-1 h-24 bg-blue-700 "
                            onPress={
                                isPendingInsertMaintenanceWithImages ||
                                isPendingSendMaintenace
                                    ? undefined
                                    : () => {
                                          //   openCamera()
                                          //   console.log('openCamera')
                                          setIsOpenCamera(true)
                                          setActive(true)
                                          console.log('setIsOpenCamera')
                                      }
                            }
                            isLoading={
                                isPendingInsertMaintenanceWithImages ||
                                isPendingSendMaintenace
                            }
                            disabled={
                                isPendingInsertMaintenanceWithImages ||
                                isPendingSendMaintenace
                            }
                        />

                        <Button
                            title="Galeria"
                            icon="image-outline"
                            className="flex-col flex-1 h-24 bg-orange-600 "
                            onPress={
                                isPendingInsertMaintenanceWithImages ||
                                isPendingSendMaintenace
                                    ? undefined
                                    : () => {
                                          openGallery()
                                          console.log('openGallery')
                                      }
                            }
                            isLoading={
                                isPendingInsertMaintenanceWithImages ||
                                isPendingSendMaintenace
                            }
                            disabled={
                                isPendingInsertMaintenanceWithImages ||
                                isPendingSendMaintenace
                            }
                        />

                        <Button
                            title="Enviar"
                            icon="send-outline"
                            isLoading={
                                isPendingInsertMaintenanceWithImages ||
                                isPendingSendMaintenace
                            }
                            className={clsx(
                                'bg-green-600 flex-col flex-1 h-24',
                                {
                                    'opacity-40':
                                        selectedPlate.length < 7 ||
                                        description.length < 4 ||
                                        selectedRisk == '' ||
                                        isPendingInsertMaintenanceWithImages ||
                                        isPendingSendMaintenace,
                                }
                            )}
                            onPress={
                                selectedPlate.length < 7 ||
                                description.length < 4 ||
                                selectedRisk == '' ||
                                isPendingInsertMaintenanceWithImages ||
                                isPendingSendMaintenace
                                    ? () =>
                                          showErrorMessage(
                                              'Falha.',
                                              'Precisa preencher todos os campos e a  descrição deve conter pelo menos 4 caracteres.'
                                          )
                                    : async () => {
                                          console.log('sendMaintenance')
                                          await sendMaintenance()
                                      }
                            }
                            disabled={
                                selectedPlate.length < 7 ||
                                description.length < 4 ||
                                selectedRisk == '' ||
                                isPendingInsertMaintenanceWithImages ||
                                isPendingSendMaintenace
                            }
                        />
                    </View>
                </View>
            </Screen>
        </>
    )
}
