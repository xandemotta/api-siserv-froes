import { ReceiptImageList } from '@/components/receipts/receipt-image-list'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { MenuHeader } from '@/components/ui/menu-header'
import { OptionsModal } from '@/components/ui/options-modal'
import { SafeScreen } from '@/components/ui/safe-screen'
import { SafeScreenY } from '@/components/ui/safe-screen-y'
import { useReceiptController } from '@/controllers/receipts/use-receipt-controller'
import { useReceiptImagesController } from '@/controllers/receipts/use-receipt-images-controller'
import { colors } from '@/styles/colors'
import delay from '@/utils/helpers/delay'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import clsx from 'clsx'
import React, { useState } from 'react'
import {
    Dimensions,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'
import { Camera } from 'react-native-vision-camera'

export default function Receipts() {
    const [stretchFix, setStretchFix] = useState(0)
    const {
        device,
        camera,
        hasPermission,

        scanned,
        setScanned,
        codeScanner,

        scanning,
        setScanning,

        active,
        setActive,

        docData,
        setDocData,

        options,
        setSelectedOption,

        sendReceipt,

        isPendingSendReceipt,

        isOptionsModalVisible,
        setIsOptionsModalVisible,

        isOpenCamera,
        setIsOpenCamera,

        takePicture,
        isPictureTaken,
        setIsPictureTaken,

        openGallery,
        imagesData,
    } = useReceiptImagesController()

    const { isPendingInsertReceipt } = useReceiptController()

    if (isOpenCamera) {
        return (
            <SafeScreenY>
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
                            onPress={async () => {
                                setStretchFix(0)
                                setActive(false)
                                await delay(400)
                                setIsOpenCamera(false)
                                setScanned(false)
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
                            // codeScanner={scanned ? undefined : codeScanner}
                            codeScanner={scanning ? codeScanner : undefined}
                            style={{
                                ...StyleSheet.absoluteFillObject,
                                width:
                                    Dimensions.get('screen').width -
                                    1 +
                                    stretchFix,
                            }}
                            onInitialized={() => setStretchFix(1)}
                            onError={(error) => console.log(error)}
                        />
                        <TouchableOpacity
                            className="absolute top-0 left-0 items-center justify-center w-12 h-12 p-2 m-4 rounded-full bg-slate-100"
                            onPress={async () => {
                                setStretchFix(0)
                                setActive(false)
                                await delay(400)
                                setIsOpenCamera(false)
                                setScanned(false)
                            }}
                        >
                            <MaterialCommunityIcons
                                name="arrow-left"
                                size={20}
                            />
                        </TouchableOpacity>
                        {scanned ? (
                            <TouchableOpacity
                                className="items-center justify-center w-20 h-20 mb-8 bg-green-600 rounded-full"
                                onPress={async () => {
                                    setStretchFix(0)
                                    setActive(false)
                                    await delay(400)
                                    setIsOpenCamera(false)
                                    setScanned(false)
                                }}
                            >
                                <MaterialCommunityIcons
                                    name="check"
                                    size={30}
                                    color={colors.white}
                                />
                            </TouchableOpacity>
                        ) : isPictureTaken ? (
                            <TouchableOpacity
                                className="items-center justify-center w-20 h-20 mb-8 bg-green-600 rounded-full"
                                onPress={async () => {
                                    setStretchFix(0)
                                    setActive(false)
                                    await delay(400)
                                    setIsOpenCamera(false)
                                    setScanned(false)
                                    setIsPictureTaken(false)
                                }}
                            >
                                <MaterialCommunityIcons
                                    name="check"
                                    size={30}
                                    color={colors.white}
                                />
                            </TouchableOpacity>
                        ) : !scanning ? (
                            <TouchableOpacity
                                className="items-center justify-center w-20 h-20 mb-8 bg-red-600 rounded-full"
                                onPress={async () => {
                                    await takePicture(docData.docNumber)
                                    setActive(false)
                                }}
                            >
                                <MaterialCommunityIcons
                                    name="camera"
                                    size={30}
                                    color={colors.white}
                                />
                            </TouchableOpacity>
                        ) : null}
                    </View>
                ) : (
                    <View className="items-center justify-center">
                        <Text className="font-bold text-white">
                            Não foi possível encontrar a Câmera, tente novamente
                        </Text>
                    </View>
                )}
            </SafeScreenY>
        )
    }

    return (
        <SafeScreen>
            <MenuHeader />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView>
                    <View className="gap-8">
                        <View className="flex-row justify-between flex-1 gap-2">
                            <View className="flex-1 gap-1">
                                <View className="flex-row">
                                    <Text className="text-white font-body">
                                        Tipo Documento{' '}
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
                                            cursorColor={colors.primary[600]}
                                            textAlignVertical="top"
                                            value={docData.docType}
                                        />

                                        {/* <TouchableOpacity
                                        onPress={() =>
                                            setIsOptionsModalVisible(
                                                !isOptionsModalVisible
                                            )
                                        }
                                    >
                                        <MaterialCommunityIcons
                                            name="chevron-down"
                                            size={22}
                                            color={colors.white}
                                        />
                                    </TouchableOpacity> */}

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
                                            (docData.docNumber !== null ||
                                                docData.docNumber !== undefined)
                                                ? docData.docNumber
                                                : ''
                                        }
                                    />
                                </Input>
                            </View>
                        </View>

                        <View className="gap-1">
                            {
                                // selectedOption === 'CTe' ||
                                // selectedOption === 'NFe' ||
                                docData.docType === 'CTe' ||
                                docData.docType === 'NFe' ? (
                                    <>
                                        <View className="flex-row">
                                            <Text className="text-white font-body">
                                                Chave{' '}
                                            </Text>

                                            <Text className="text-red-500 font-body">
                                                *
                                            </Text>
                                        </View>
                                        <Input>
                                            <Input.Field
                                                maxLength={44}
                                                autoCapitalize="none"
                                                returnKeyType="done"
                                                enablesReturnKeyAutomatically
                                                cursorColor={
                                                    colors.primary[600]
                                                }
                                                textAlignVertical="top"
                                                value={
                                                    docData &&
                                                    (docData.key !== null ||
                                                        docData.key !==
                                                            undefined)
                                                        ? docData.key
                                                        : null
                                                }
                                            />

                                            <TouchableOpacity
                                                onPress={() => {
                                                    let newDocData = {
                                                        ...docData,
                                                    }

                                                    newDocData.key = ''
                                                    setDocData(newDocData)
                                                }}
                                            >
                                                <MaterialCommunityIcons
                                                    name="trash-can"
                                                    size={22}
                                                    color={colors.white}
                                                />
                                            </TouchableOpacity>

                                            <TouchableOpacity
                                                onPress={() => {
                                                    setIsOpenCamera(true)
                                                    setActive(true)
                                                    setScanning(true)
                                                }}
                                            >
                                                <MaterialCommunityIcons
                                                    name="barcode-scan"
                                                    size={22}
                                                    color={colors.white}
                                                />
                                            </TouchableOpacity>
                                        </Input>
                                    </>
                                ) : null
                            }
                        </View>

                        <View className="gap-1">
                            <Text className="text-white font-body">
                                Recebedor (opcional)
                            </Text>

                            <Input>
                                <Input.Field
                                    maxLength={40}
                                    onChangeText={(value) => {
                                        let newDocData = {
                                            ...docData,
                                        }

                                        newDocData.receiver = value
                                        setDocData(newDocData)
                                    }}
                                    autoCapitalize="none"
                                    returnKeyType="done"
                                    enablesReturnKeyAutomatically
                                    cursorColor={colors.primary[600]}
                                    textAlignVertical="top"
                                />
                            </Input>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

            <View className="justify-end flex-1 gap-4">
                <View className="flex-1">
                    <ReceiptImageList
                        images={imagesData}
                        loading={isPendingInsertReceipt || isPendingSendReceipt}
                        // receipt={_receipt}
                    />
                </View>

                <View className="flex-row items-end justify-between flex-1 gap-2 ">
                    <Button
                        title="Câmera"
                        icon="camera-outline"
                        className={clsx('bg-blue-700 flex-col flex-1 h-24', {
                            'opacity-40':
                                docData.docNumber === '' ||
                                docData.docNumber === null ||
                                docData.docNumber === undefined ||
                                docData.docType === '' ||
                                docData.docType === null ||
                                docData.docType === undefined ||
                                isPendingInsertReceipt ||
                                isPendingSendReceipt,
                        })}
                        onPress={
                            isPendingInsertReceipt || isPendingSendReceipt
                                ? undefined
                                : async () => {
                                      setIsOpenCamera(true)
                                      await delay(400)
                                      setActive(true)
                                      setScanning(false)
                                      setScanned(false)
                                  }
                        }
                        isLoading={
                            isPendingInsertReceipt || isPendingSendReceipt
                        }
                        disabled={
                            isPendingInsertReceipt ||
                            isPendingSendReceipt ||
                            docData.docNumber === '' ||
                            docData.docNumber === null ||
                            docData.docNumber === undefined ||
                            docData.docType === '' ||
                            docData.docType === null ||
                            docData.docType === undefined
                        }
                    />

                    <Button
                        title="Galeria"
                        icon="image-outline"
                        className={clsx('bg-orange-600 flex-col flex-1 h-24', {
                            'opacity-40':
                                docData.docNumber === '' ||
                                docData.docNumber === null ||
                                docData.docNumber === undefined ||
                                docData.docType === '' ||
                                docData.docType === null ||
                                docData.docType === undefined ||
                                isPendingInsertReceipt ||
                                isPendingSendReceipt,
                        })}
                        onPress={
                            docData.docNumber === '' ||
                            docData.docNumber === null ||
                            docData.docNumber === undefined ||
                            docData.docType === '' ||
                            docData.docType === null ||
                            docData.docType === undefined ||
                            isPendingInsertReceipt ||
                            isPendingSendReceipt
                                ? undefined
                                : () => {
                                      openGallery(docData.docNumber)
                                      console.log('openGallery')
                                  }
                        }
                        isLoading={
                            isPendingInsertReceipt || isPendingSendReceipt
                        }
                        disabled={
                            docData.docNumber === '' ||
                            docData.docNumber === null ||
                            docData.docNumber === undefined ||
                            docData.docType === '' ||
                            docData.docType === null ||
                            docData.docType === undefined ||
                            isPendingInsertReceipt ||
                            isPendingSendReceipt
                        }
                    />

                    <Button
                        title="Enviar"
                        icon="send-outline"
                        isLoading={
                            isPendingInsertReceipt || isPendingSendReceipt
                        }
                        className={clsx('bg-green-600 flex-col flex-1 h-24', {
                            'opacity-40':
                                imagesData.length === 0 ||
                                docData.docNumber === '' ||
                                docData.docNumber === null ||
                                docData.docNumber === undefined ||
                                docData.docType === '' ||
                                docData.docType === null ||
                                docData.docType === undefined ||
                                isPendingInsertReceipt ||
                                isPendingSendReceipt,
                        })}
                        onPress={
                            imagesData.length === 0 ||
                            docData.docNumber === '' ||
                            docData.docNumber === null ||
                            docData.docNumber === undefined ||
                            docData.docType === '' ||
                            docData.docType === null ||
                            docData.docType === undefined ||
                            isPendingInsertReceipt ||
                            isPendingSendReceipt
                                ? undefined
                                : async () => {
                                      console.log(docData)
                                      await sendReceipt()
                                  }
                        }
                        disabled={
                            imagesData.length === 0 ||
                            docData.docNumber === '' ||
                            docData.docNumber === null ||
                            docData.docNumber === undefined ||
                            docData.docType === '' ||
                            docData.docType === null ||
                            docData.docType === undefined ||
                            isPendingInsertReceipt ||
                            isPendingSendReceipt
                        }
                    />
                </View>
            </View>
        </SafeScreen>
    )
}
