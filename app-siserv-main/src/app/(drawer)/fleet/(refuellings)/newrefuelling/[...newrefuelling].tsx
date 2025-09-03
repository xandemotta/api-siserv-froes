import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { MenuHeader } from '@/components/ui/menu-header'
import { OptionsModal } from '@/components/ui/options-modal'
import { SafeScreen } from '@/components/ui/safe-screen'
import { SafeScreenY } from '@/components/ui/safe-screen-y'
import { useReceiptImagesController } from '@/controllers/receipts/use-receipt-images-controller'
import { useRefuellingsController } from '@/controllers/refuellings/use-refuelling-controller'
import { TABABAST } from '@/db/tables/tababast'
import { useNavigation } from 'expo-router' 
import { colors } from '@/styles/colors'
import delay from '@/utils/helpers/delay'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import React, { useEffect, useState } from 'react'
import {
	Dimensions,
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	StyleSheet,
	Text,
	TouchableOpacity,
	View
} from 'react-native'
import { Camera } from 'react-native-vision-camera'


export default function AddRefuelings() {
	
	const { 
		createRefuellingMutateAsync, 
		isSuccessCreateRefuelling 
	} = useRefuellingsController()

	const { goBack } = useNavigation()

	const atumalaca = () => [
		{ nocli: 1, nomcli: "Posto 1" },
		{ nocli: 2, nomcli: "Posto 2" },
		{ nocli: 3, nomcli: "Postoooooooo" },
		{ nocli: 4, nomcli: "asdasdas" }
	]

	const combustivel = () => [
		{ nofuel: 1, nomfuel: "Diesel S500" },
		{ nofuel: 2, nomfuel: "Querosene" },
		{ nofuel: 3, nomfuel: "Spiritus 92% Alc" }
	]

	const new_atumalaca = () => atumalaca().map((item) => `${item.nocli} - ${item.nomcli}`)
	const new_combustivel = () => combustivel().map(item => `${item.nofuel} - ${item.nomfuel}`)

	const [isGasStationModalVisible, setIsGasStationModalVisible] = useState(false)
	const [isFuelTypeModalVisible, setIsFuelTypeModalVisible] = useState(false)

	const [selectedGasStation, setSelectedGasStation] = useState("")
	const [selectedFuelType, setSelectedFuelType] = useState("")

	const [formData, setFormData] = useState<Partial<TABABAST>>({})

	const [qtde, setQtde] = useState("")
	const [vlrUnit, setVlrUnit] = useState("")

	const [isEditing, setIsEditing] = useState(false)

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

		sendReceipt,

		isPendingSendReceipt,

		isOpenCamera,
		setIsOpenCamera,

		takePicture,
		isPictureTaken,
		setIsPictureTaken,

		openGallery,
		imagesData,
	} = useReceiptImagesController()

	const handleSave = async () => {
		await createRefuellingMutateAsync(formData)
	}
		
	useEffect(() => {
		if (isSuccessCreateRefuelling) return goBack()
	}, [isSuccessCreateRefuelling]) 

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
				className="flex-1"
			>
				<ScrollView>
					<View className="gap-8 py-2">
						<Text className="text-white font-body text-center">
							Informações da nota
						</Text>
						<View className="flex-col flex-1 gap-2">
							<View className="gap-1">
								<View className="flex-row">
									<Text className="text-white font-body">
										Nº da NF-e{' '}
									</Text>

									<Text className="text-red-500 font-body">
										*
									</Text>
								</View>

								<Input>
									<Input.Field
										editable={true}
										placeholder="Digite o número da NF-e"
										autoCorrect={false}
										keyboardType='number-pad'
										returnKeyType="next"
										enablesReturnKeyAutomatically
										maxLength={20}
										onFocus={() => {
											setIsEditing(true)
										}}
										onBlur={() => {
											setIsEditing(false)
										}}
										onChangeText={(value) => {
											setFormData((prevState) => {
												return {
													...prevState,
													nf: parseInt(value)
												}
											})
										}}
										value={`${formData.nf ? formData.nf : ''}`}
									/>
								</Input>
							</View>
							<View className="gap-1">
								<View className="flex-row">
									<Text className="text-white font-body">
										Chave da NF-e{' '}
									</Text>

									<Text className="text-red-500 font-body">
										*
									</Text>
								</View>
								<Input>
									<Input.Field
										maxLength={44}
										placeholder="Digite ou escaneie a chave da NF-e"
										keyboardType="number-pad"
										returnKeyType="done"
										enablesReturnKeyAutomatically
										cursorColor={colors.primary[600]}
										textAlignVertical="top"
										onFocus={() => {
											setIsEditing(true)
										}}
										onBlur={() => {
											setIsEditing(false)
										}}
										onChangeText={(value) => {
											setFormData((prevState) => {
												return {
													...prevState,
													chavenfe: value
												}
											})
										}}
										value={formData.chavenfe ?? ''}
									/>

									<TouchableOpacity
										onPress={() => {
											setFormData({ chavenfe: null })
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
							</View>
						</View>

						<Text className="text-white font-body text-center">
							Informações de viagem
						</Text>
						<View className="flex-col flex-1 gap-2">
						<View className="gap-1">
								<View className="flex-row">
									<Text className="text-white font-body">
										Posto / Estabelecimento{' '}
									</Text>

									<Text className="text-red-500 font-body">
										*
									</Text>
								</View>

								<TouchableOpacity
									onPress={() =>
										setIsGasStationModalVisible(
											!isGasStationModalVisible
										)
									}
								>
									<Input>
										<Input.Field
											editable={false}
											placeholder="Posto de abastecimento"
											returnKeyType="next"
											onChangeText={(value) => {
												setFormData((prevState) => {
													return {
														...prevState,
														nocli: value
													}
												})
											}}
											enablesReturnKeyAutomatically
											cursorColor={colors.primary[600]}
											textAlignVertical="top"
											value={selectedGasStation}
										/>
										<OptionsModal
											options={new_atumalaca}
											setSelectedOption={(option) => {
												setSelectedGasStation(option)
												setFormData((prevState) => {
													return {
														...prevState,
														nocli: parseInt(option.split(' ')[0])
													}
												})
												setIsGasStationModalVisible(false);
											}}
											isOptionsModalVisible={
												isGasStationModalVisible
											}
											handleOptionsModalVisible={
												setIsGasStationModalVisible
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
							<View className="gap-1">
								<View className="flex-row">
									<Text className="text-white font-body">
										Hodômetro / KM atual{' '}
									</Text>
									<Text className="text-red-500 font-body">
										*
									</Text>
								</View>

								<Input>
									<Input.Field
										maxLength={10}
										placeholder="000.000"
										keyboardType="number-pad"
										returnKeyType="done"
										enablesReturnKeyAutomatically
										cursorColor={colors.primary[600]}
										textAlignVertical="top"
										onFocus={() => {
											setIsEditing(true)
										}}
										onBlur={() => {
											setIsEditing(false)
										}}
										onChangeText={(value) => {
											setFormData((prevState) => {
												return {
													...prevState,
													km: parseInt(value)
												}
											})
										}}
										value={`${formData.km ?? ''}`}
									/>
								</Input>
							</View>
							<View className="gap-1">
								<View className="flex-row">
									<Text className="text-white font-body">
										Tipo de combustível{' '}
									</Text>

									<Text className="text-red-500 font-body">
										*
									</Text>
								</View>

								<TouchableOpacity
									onPress={() =>
										setIsFuelTypeModalVisible(
											!isFuelTypeModalVisible
										)
									}
								>
									<Input>
										<Input.Field
											editable={false}
											placeholder="Diesel"
											returnKeyType="next"
											enablesReturnKeyAutomatically
											cursorColor={colors.primary[600]}
											textAlignVertical="top"
											value={selectedFuelType}
										/>
										<OptionsModal
											options={new_combustivel}
											setSelectedOption={(option) => {
												setSelectedFuelType(option)
												setFormData((prevState) => {
													return {
														...prevState,
														nopro_abast: parseInt(option.split(' ')[0])
													}
												})
												setIsFuelTypeModalVisible(false)
											}}
											isOptionsModalVisible={
												isFuelTypeModalVisible
											}
											handleOptionsModalVisible={
												setIsFuelTypeModalVisible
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
						</View>
						<Text className="text-white font-body text-center">
							Dados do abastecimento
						</Text>
						<View className="gap-2">
							<View className="flex-row flex-1 gap-2">
								<View className="flex-1 gap-1">
									<View className="flex-row">
										<Text className="text-white font-body">
											Litros{' '}
										</Text>
										<Text className="text-red-500 font-body">
											*
										</Text>
									</View>

									<Input>
										<Input.Field
											maxLength={10}
											placeholder="0"
											keyboardType="number-pad"
											returnKeyType="done"
											enablesReturnKeyAutomatically
											cursorColor={colors.primary[600]}
											textAlignVertical="top"
											onFocus={() => {
												setIsEditing(true)
											}}
											onBlur={() => {
												setIsEditing(false)
												setFormData((prevState) => {
													return {
														...prevState,
														qtde: parseFloat(qtde),
														vlrtotal: parseFloat(qtde) * (prevState.vlrunit ?? 0)
													}
												})
											}}
											onChangeText={(value) => {
												const formattedValue = value.replace(',', '.')
												setQtde(formattedValue)
											}}
											value={qtde}
										/>
									</Input>
								</View>
								<View className="flex-1 gap-1">
									<View className="flex-row">
										<Text className="text-white font-body">
											Valor por litro{' '}
										</Text>
										<Text className="text-red-500 font-body">
											*
										</Text>
									</View>

									<Input>
										<Input.Field
											maxLength={10}
											placeholder="R$0,00"
											keyboardType="decimal-pad"
											returnKeyType="done"
											enablesReturnKeyAutomatically
											cursorColor={colors.primary[600]}
											textAlignVertical="top"
											onFocus={() => {
												setIsEditing(true)
											}}
											onBlur={() => {
												setIsEditing(false)
												setFormData((prevState) => {
													return {
														...prevState, 
														vlrunit: parseFloat(vlrUnit),
														vlrtotal: parseFloat(vlrUnit) * (prevState.qtde ?? 0)
													}
												})
											}}
											onChangeText={(value) => {
												const formattedValue = value.replace(',', '.')
												setVlrUnit(formattedValue)
											}}
											value={vlrUnit}
											/>
									</Input>
								</View>

								<View className="flex-1 gap-1">
									<View className="flex-row">
										<Text className="text-white font-body">
											Valor total{' '}
										</Text>
									</View>

									<Input>
										<Input.Field
											editable={false}
											placeholder="R$0,00"
											autoCapitalize="none"
											returnKeyType="done"
											enablesReturnKeyAutomatically
											cursorColor={colors.primary[600]}
											textAlignVertical="top"
											value={`${formData.vlrtotal ? formData.vlrtotal.toFixed(2) : ''}`}
										/>
									</Input>
								</View>
							</View>

							<View>
								<View className="gap-1">
									<Text className="text-white font-body">
										Observação
									</Text>
								</View>
								<Input>
									<Input.Field
										maxLength={100}
										placeholder="Descrição e detalhes"
										autoCapitalize="none"
										returnKeyType="done"
										enablesReturnKeyAutomatically
										cursorColor={colors.primary[600]}
										textAlignVertical="top"
										onFocus={() => {
											setIsEditing(true)
										}}
										onBlur={() => {
											setIsEditing(false)
										}}
										onChangeText={(value) => {
											setFormData((prevState) => {
												return {
													...prevState,
													obs: value
												}
											})
										}}
										value={formData.obs ?? ''}
										/>
								</Input>
							</View>
						</View>
					</View>
				</ScrollView>
			</KeyboardAvoidingView>
			{!isEditing ?
				<View className="absolute bottom-0 right-0 items-center justify-center w-16 h-16 p-2 m-4 my-6 rounded-full bg-blue-700">
					<TouchableOpacity>
						<MaterialCommunityIcons
							name="floppy"
							onPress={handleSave}
							size={35}
							color={colors.white}
						/>
					</TouchableOpacity>
				</View> : null
			}
		</SafeScreen>
	)
}