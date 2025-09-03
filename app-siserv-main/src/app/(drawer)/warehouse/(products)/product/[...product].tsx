import { Stack, useLocalSearchParams, useRouter } from 'expo-router'
import React, { useEffect, useRef, useState } from 'react'
import { Screen } from '@/components/ui/screen'
import {
    Animated,
    Easing,
    ScrollView,
    TouchableOpacity,
    View,
} from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Text } from 'react-native'
import { colors } from '@/styles/colors'
import clsx from 'clsx'
import { IProduct } from '@/types/entities/product'
import { ProductCardDetails } from '@/components/products/product-card-details'
import { Input } from '@/components/ui/input'
import { useProducts } from '@/hooks/products/use-products'
import LoadingOverlay from '@/components/ui/loading-overlay'
import { queryClient } from '@/lib/react-query/query-client'

export default function Product() {
    const { back, replace } = useRouter()

    const [isExpanded, setIsExpanded] = useState(false)
    const [qrCodeRead, setQrCodeRead] = useState('')

    const { product }: any = useLocalSearchParams()
    const _product: IProduct = JSON.parse(product[0])
    const _codescan: any = JSON.parse(product[1])

    const [codeEANRead, setCodeEANRead] = useState(_codescan.codeEAN)
    const [codeBoxRead, setCodeBoxRead] = useState(_codescan.codeBoxes)

    const animatedWidth = useRef(new Animated.Value(60)).current
    const descriptionOpacity = useRef(new Animated.Value(0)).current
    const descriptionTranslate = useRef(new Animated.Value(0)).current

    const handlePress = () => {
        setIsExpanded((prev) => !prev)

        const targetWidth = isExpanded ? 60 : 200
        const targetOpacity = isExpanded ? 0 : 1
        const targetTranslate = isExpanded ? 20 : 0

        Animated.timing(animatedWidth, {
            toValue: targetWidth,
            duration: 300,
            easing: Easing.ease,
            useNativeDriver: false,
        }).start()

        Animated.timing(descriptionOpacity, {
            toValue: targetOpacity,
            duration: 300,
            useNativeDriver: true,
        }).start()

        Animated.timing(descriptionTranslate, {
            toValue: targetTranslate,
            duration: 300,
            easing: Easing.out(Easing.exp),
            useNativeDriver: true,
        }).start()
    }

    const closeQrCodeButton = () => {
        setIsExpanded(false)
        animatedWidth.setValue(60)
        descriptionOpacity.setValue(0)
        descriptionTranslate.setValue(20)
    }

    const { updateProductAsync, isPendingUpdateProduct, isErrorUpdateProduct } =
        useProducts()

    const handleUpdateProduct = async () => {
        if (codeEANRead || codeBoxRead) {
            const newProduct = {
                nopro: _product.nopro,
                barpro: codeEANRead,
                barprocx: codeBoxRead,
            }
            await updateProductAsync(newProduct)

            if (isErrorUpdateProduct) {
                return
            }

            back()
            queryClient.invalidateQueries({
                queryKey: [`/produtos/lista`],
            })
        }
    }

    useEffect(() => {
        if (_codescan) {
            if (_codescan.codeEAN && _codescan.ean) {
                setCodeEANRead(_codescan.codeEAN)
            }
            if (_codescan.codeBoxes && _codescan.boxes) {
                setCodeBoxRead(_codescan.codeBoxes)
            }
        }

        // return () => {
        //     setCodeEANRead('')
        //     setCodeBoxRead('')
        // }
    }, [_codescan])

    return (
        <>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: `Produto N.º ${_product.nopro}`,
                }}
            />

            <Screen>
                <ScrollView>
                    <View className="gap-1 pb-4">
                        <View className="flex-row">
                            <Text className="text-white font-body">
                                Código EAN{' '}
                            </Text>

                            <Text className="text-red-500 font-body">*</Text>
                        </View>
                        <Input>
                            <Input.Field
                                maxLength={44}
                                autoCapitalize="none"
                                returnKeyType="done"
                                enablesReturnKeyAutomatically
                                cursorColor={colors.primary[600]}
                                textAlignVertical="top"
                                value={codeEANRead}
                                onChangeText={(value) => {
                                    setCodeEANRead(value)
                                }}
                            />

                            <TouchableOpacity
                                onPress={() => {
                                    let productJSON = JSON.stringify(_product)
                                    let codeJSON = JSON.stringify({
                                        codeEAN: null,
                                        codeBoxes: codeBoxRead,
                                        ean: true,
                                        boxes: false,
                                    })
                                    replace(
                                        `/(drawer)/warehouse/(products)/codescan/${productJSON}/${codeJSON}`
                                    )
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

                    <View className="gap-1 pb-4">
                        <View className="flex-row">
                            <Text className="text-white font-body">
                                Código caixas{' '}
                            </Text>

                            <Text className="text-red-500 font-body">*</Text>
                        </View>
                        <Input>
                            <Input.Field
                                maxLength={44}
                                autoCapitalize="none"
                                returnKeyType="done"
                                enablesReturnKeyAutomatically
                                cursorColor={colors.primary[600]}
                                textAlignVertical="top"
                                value={codeBoxRead}
                                onChangeText={(value) => {
                                    setCodeBoxRead(value)
                                }}
                            />

                            <TouchableOpacity
                                onPress={() => {
                                    let productJSON = JSON.stringify(_product)
                                    let codeJSON = JSON.stringify({
                                        codeEAN: codeEANRead,
                                        codeBoxes: null,
                                        ean: false,
                                        boxes: true,
                                    })
                                    replace(
                                        `/(drawer)/warehouse/(products)/codescan/${productJSON}/${codeJSON}`
                                    )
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
                    <ProductCardDetails product={_product} />
                </ScrollView>

                {isExpanded ? (
                    <TouchableOpacity
                        className="absolute z-40 w-full h-full p-8 "
                        onPress={closeQrCodeButton}
                    ></TouchableOpacity>
                ) : null}

                <View className="absolute bottom-0 right-0 z-50 items-center justify-center pb-4">
                    <View className="flex-col gap-2">
                        {/* <TouchableOpacity
                            onPress={() => {
                                if (isExpanded) {
                                    closeQrCodeButton()
                                    let productJSON = JSON.stringify(_product)
                                    let codeJSON = JSON.stringify({
                                        code: null,
                                    })
                                    replace(
                                        `/(drawer)/warehouse/(products)/codescan/${productJSON}/${codeJSON}`
                                    )
                                } else {
                                    handlePress()
                                }
                            }}
                            // disabled={isLoading || _pallet.status == 'E'}
                        >
                            <Animated.View
                                className={clsx(
                                    'items-center justify-center w-16 h-16 p-2 m-4 bg-blue-500 rounded-full',
                                    {
                                        // 'opacity-40':
                                        //     _product.barpro == 'SEM GTIN' ||
                                        //     _product.barpro == null,
                                    }
                                )}
                                style={{
                                    width: animatedWidth,
                                }}
                            >
                                <View className="flex-row items-center justify-start gap-2 px-2">
                                    <MaterialCommunityIcons
                                        name="barcode-scan"
                                        size={30}
                                        color={colors.white}
                                    />

                                    {isExpanded && (
                                        <Animated.View
                                            style={{
                                                opacity: descriptionOpacity,
                                                transform: [
                                                    {
                                                        translateX:
                                                            descriptionTranslate,
                                                    },
                                                ],
                                            }}
                                        >
                                            <Text className="text-center text-white">
                                                Ler código barras
                                            </Text>
                                        </Animated.View>
                                    )}
                                </View>
                            </Animated.View>
                        </TouchableOpacity> */}

                        <TouchableOpacity
                            onPress={() => {
                                if (isExpanded) {
                                    handleUpdateProduct()
                                } else {
                                    handlePress()
                                }
                            }}
                            // disabled={isLoading || _pallet.status == 'E'}
                        >
                            <Animated.View
                                className={clsx(
                                    'justify-center h-16 p-2 m-4 bg-green-600 rounded-full',
                                    {
                                        // 'opacity-40':
                                        //     _product.barpro == 'SEM GTIN' ||
                                        //     _product.barpro == null,
                                    }
                                )}
                                style={{
                                    width: animatedWidth,
                                }}
                            >
                                <View className="flex-row items-center justify-start gap-2 px-2">
                                    <MaterialCommunityIcons
                                        name="check"
                                        size={35}
                                        color={colors.white}
                                    />

                                    {isExpanded && (
                                        <Animated.View
                                            style={{
                                                opacity: descriptionOpacity,
                                                transform: [
                                                    {
                                                        translateX:
                                                            descriptionTranslate,
                                                    },
                                                ],
                                            }}
                                        >
                                            <Text className="text-center text-white">
                                                Cadastrar
                                            </Text>
                                        </Animated.View>
                                    )}
                                </View>
                            </Animated.View>
                        </TouchableOpacity>
                    </View>
                </View>
            </Screen>

            <LoadingOverlay shouldRender={isPendingUpdateProduct} />
        </>
    )
}
