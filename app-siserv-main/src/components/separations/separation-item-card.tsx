import clsx from 'clsx'
import { Text, TextInput, View } from 'react-native'

import { Card } from '../ui/card'
import { colors } from '@/styles/colors'
import {
    ISeparation,
    ISeparationMov,
    ISeparationMovItem,
} from '@/types/entities/separations'
import { Button } from '../ui/button'
import {
    Dispatch,
    SetStateAction,
    useCallback,
    useEffect,
    useState,
} from 'react'
import { SeparationPartialConfirmModal } from './separation-partial-confirm-modal'
import { useRouter } from 'expo-router'
import { useSeparations } from '@/hooks/separations/use-separations'
import { useClientWmsParams } from '@/hooks/client/use-client-wms-params'
import { showErrorMessage, showWarningMessage } from '@/lib/toast/toasts'

interface Props {
    addressCode: any
    isLoading: boolean
    separation: ISeparation
    separationItem: ISeparationMov
    separationsItens: ISeparationMov[]
    separatedValue: number | null
    setSeparatedValue: Dispatch<SetStateAction<number | null>>
    currentSeparationMov: ISeparationMov | null
    setCurrentSeparationMov: Dispatch<SetStateAction<ISeparationMov | null>>
    // handleBarcodeButton: () => void
    // handleConfirmAddressButton: () => void
}

export function SeparationItemCard({
    addressCode,
    isLoading,
    separation,
    separationItem,
    separationsItens,
    separatedValue,
    setSeparatedValue,
    currentSeparationMov,
    setCurrentSeparationMov,
}: Props) {
    const { push, replace } = useRouter()
    const [isPartialConfirmVisible, setIsPartialConfirmVisible] =
        useState(false)
    const [isPalletCorrect, setIsPalletCorrect] = useState(false)
    const [isAddressCorrect, setIsAddressCorrect] = useState(false)
    const [inputValue, setInputValue] = useState('')

    const { separateItensAsync, isPendingSeparateItens, isErrorSeparateItens } =
        useSeparations(separation?.nosepara)

    const { clientWmsParams } = useClientWmsParams(separationItem.nocli)

    const handleConfirmAddress = (code: any) => {
        const isSameItemFromCode =
            code?.separationItem?.noosmov === separationItem.noosmov &&
            code?.separationItem?.itemnoosmov === separationItem.itemnoosmov &&
            code?.separationItem?.nopro === separationItem.nopro &&
            code?.separationItem?.gen_noseparamov ===
                separationItem.gen_noseparamov
        const isPalletIncorrect = code?.isPalletCorrect === false
        const isAddressIncorrect = code?.isAddressCorrect === false
        const isPalletCorrect = code?.isPalletCorrect
        const isAddressCorrect = code?.isAddressCorrect

        if (isSameItemFromCode) {
            if (isPalletIncorrect) setIsPalletCorrect(false)
            if (isAddressIncorrect) setIsAddressCorrect(false)
            if (isPalletCorrect) setIsPalletCorrect(true)
            if (isAddressCorrect) setIsAddressCorrect(true)

            // if (isSameItemAsCurrent) {
            //     console.log('same item as current, updating')
            //     setCurrentSeparationMov(code?.separationItem)
            // }
        }

        // setCurrentSeparationMov(code?.separationItem)
    }

    const confirmAddressButtonAction = () => {
        const newItem = {
            ...separationItem,
            nompro: separationItem.nompro.replace(/[^\w\s]/gi, ' '),
        }
        let separationJSON = JSON.stringify(separation)
        let separationItemJSON = JSON.stringify(newItem)
        let codeJSON = JSON.stringify({ code: null })
        replace(
            `/(drawer)/warehouse/(separations)/separationConfirm/${separationJSON}/${separationItemJSON}/${codeJSON}`
        )
    }

    const inputEditableCondition = () => {
        const hasQtdeseparado = separationItem.qtdeseparado !== 0
        const isObrigLeitor = clientWmsParams?.obrig_leitor === 'T'
        const isObrigLerenderecoSep =
            clientWmsParams?.obrig_lerendereco_sep === 'T'
        const isAddressIncorrect =
            !addressCode?.isPalletCorrect || !addressCode?.isAddressCorrect
        const isEditingSameItem =
            currentSeparationMov?.noosmov === separationItem.noosmov &&
            currentSeparationMov?.itemnoosmov === separationItem.itemnoosmov &&
            currentSeparationMov?.nopro === separationItem.nopro &&
            currentSeparationMov?.gen_noseparamov ===
                separationItem.gen_noseparamov

        if (
            isObrigLerenderecoSep &&
            !isAddressIncorrect &&
            !isEditingSameItem
        ) {
            return false
        }

        if (isObrigLerenderecoSep && isAddressIncorrect) {
            return false
        }

        if (isObrigLeitor && !hasQtdeseparado) {
            return false
        }

        if (hasQtdeseparado) {
            return false
        }

        if (!isEditingSameItem && isObrigLerenderecoSep) {
            return false
        }

        return true
    }

    const inputOpacityCondition = () => {
        const hasQtdeseparado = separationItem.qtdeseparado !== 0
        const isObrigLeitor = clientWmsParams?.obrig_leitor === 'T'
        const isObrigLerenderecoSep =
            clientWmsParams?.obrig_lerendereco_sep === 'T'
        const isAddressIncorrect =
            !addressCode?.isPalletCorrect || !addressCode?.isAddressCorrect
        const isEditingDifferentItem =
            currentSeparationMov?.noosmov !== separationItem.noosmov &&
            currentSeparationMov?.itemnoosmov !== separationItem.itemnoosmov &&
            currentSeparationMov?.nopro !== separationItem.nopro &&
            currentSeparationMov?.gen_noseparamov !==
                separationItem.gen_noseparamov

        if (isObrigLerenderecoSep && isAddressIncorrect) {
            return true
        }

        if (isObrigLeitor && !hasQtdeseparado) {
            return true
        }

        if (hasQtdeseparado) {
            return true
        }

        if (
            isEditingDifferentItem &&
            isObrigLerenderecoSep &&
            isAddressIncorrect
        ) {
            return true
        }

        return false
    }

    const inputValueChangeCondition = (value: string) => {
        setCurrentSeparationMov(separationItem)

        if (value.length > 0 && isNaN(parseFloat(value))) {
            return
        }
        if (parseFloat(value) > separationItem.qtdesolic) {
            setInputValue(separationItem.qtdesolic.toString())
        } else {
            setInputValue(value)
        }
    }

    const inputValueFocus = () => {
        setCurrentSeparationMov(separationItem)
    }

    const readBarcodeButton = () => {
        const hasQtdeseparado = separationItem.qtdeseparado !== 0
        const isObrigLeitor = clientWmsParams?.obrig_leitor === 'T'
        const isObrigLerenderecoSep =
            clientWmsParams?.obrig_lerendereco_sep === 'T'
        const isAddressIncorrect =
            !addressCode?.isPalletCorrect || !addressCode?.isAddressCorrect
        const isEditingDifferentItem =
            currentSeparationMov?.noosmov !== separationItem.noosmov &&
            currentSeparationMov?.itemnoosmov !== separationItem.itemnoosmov &&
            currentSeparationMov?.nopro !== separationItem.nopro &&
            currentSeparationMov?.gen_noseparamov !==
                separationItem.gen_noseparamov

        if (!isObrigLeitor) {
            showWarningMessage(
                'Atenção',
                'Este cliente não está parametrizado para leitura na separação.'
            )
            return
        }

        if (isAddressIncorrect && isObrigLerenderecoSep && isObrigLeitor) {
            showWarningMessage(
                'Atenção',
                'Precisa confirmar endereçamento/pallet para prosseguir.'
            )
            return
        }

        if (isEditingDifferentItem && isObrigLerenderecoSep) {
            showWarningMessage(
                'Atenção',
                `Item ${separationsItens.findIndex((obj) => obj.gen_noseparamov === currentSeparationMov?.gen_noseparamov) + 1} em processamento, termine o processo ou volte e atualize a separação.`
            )
            return
        }

        const newItem = {
            ...separationItem,
            nompro: separationItem.nompro.replace(/[^\w\s]/gi, ' '),
        }
        const separationJSON = JSON.stringify(separationItem)
        const separationItemJSON = JSON.stringify(newItem)
        push(
            `/(drawer)/warehouse/(separations)/separationItem/${separationJSON}/${separationItemJSON}`
        )
    }

    const readBarcodeButtonStyle = () => {
        const hasQtdeseparado = separationItem.qtdeseparado !== 0
        const isObrigLeitor = clientWmsParams?.obrig_leitor === 'T'
        const isObrigLerenderecoSep =
            clientWmsParams?.obrig_lerendereco_sep === 'T'
        const isAddressIncorrect =
            !addressCode?.isPalletCorrect || !addressCode?.isAddressCorrect
        const isEditingDifferentItem =
            currentSeparationMov?.noosmov !== separationItem.noosmov &&
            currentSeparationMov?.itemnoosmov !== separationItem.itemnoosmov &&
            currentSeparationMov?.nopro !== separationItem.nopro &&
            currentSeparationMov?.gen_noseparamov !==
                separationItem.gen_noseparamov

        if (!isObrigLeitor) {
            return 'flex-1 bg-orange-400 opacity-40'
        }

        if (isAddressIncorrect && isObrigLerenderecoSep && isObrigLeitor) {
            return 'flex-1 bg-orange-400 opacity-40'
        }

        if (isEditingDifferentItem && isObrigLerenderecoSep) {
            return 'flex-1 bg-orange-400 opacity-40'
        }
        return 'flex-1 bg-orange-400'
    }

    const separateButtonTitle = useCallback(() => {
        const inputValueNumber = isNaN(parseFloat(inputValue))
            ? 0
            : parseFloat(inputValue)
        const hasQtdeseparado = separationItem.qtdeseparado !== 0
        const isQtdeDifferentSolicAndZero =
            separationItem?.qtdesolic != inputValueNumber &&
            inputValueNumber == 0
        const isObrigLeitor = clientWmsParams?.obrig_leitor === 'T'
        const isObrigLerenderecoSep =
            clientWmsParams?.obrig_lerendereco_sep === 'T'
        const isAddressIncorrect =
            !addressCode?.isPalletCorrect || !addressCode?.isAddressCorrect
        const isEditingSameItem =
            currentSeparationMov?.noosmov === separationItem.noosmov &&
            currentSeparationMov?.itemnoosmov === separationItem.itemnoosmov &&
            currentSeparationMov?.nopro === separationItem.nopro &&
            currentSeparationMov?.gen_noseparamov ===
                separationItem.gen_noseparamov
        const isPartial =
            inputValueNumber > 0 &&
            inputValueNumber != separationItem?.qtdesolic

        if (hasQtdeseparado) {
            return 'Refazer'
        }

        if (
            (isObrigLeitor && isQtdeDifferentSolicAndZero) ||
            inputValueNumber == null
        ) {
            return 'Total'
        }

        if (isObrigLerenderecoSep && isAddressIncorrect) {
            return 'Total'
        }

        if (!isEditingSameItem && isObrigLerenderecoSep) {
            return 'Total'
        }

        if (isPartial) {
            return 'Parcial'
        }

        return 'Total'
    }, [
        addressCode,
        separationItem,
        inputValue,
        isLoading,
        currentSeparationMov,
        isPalletCorrect,
        isAddressCorrect,
        clientWmsParams,
    ])

    const separateButtonDisable = useCallback(() => {
        const inputValueNumber = parseFloat(inputValue)
        const isQtdeDifferentSolicAndZero =
            separationItem?.qtdesolic != inputValueNumber &&
            inputValueNumber == 0
        const isObrigLeitor = clientWmsParams?.obrig_leitor === 'T'

        if (isPendingSeparateItens) {
            return true
        }

        if (
            (isObrigLeitor && isQtdeDifferentSolicAndZero) ||
            inputValueNumber == null
        ) {
            return true
        }

        return false
    }, [
        isPendingSeparateItens,
        separationItem,
        inputValue,
        currentSeparationMov,
        isPalletCorrect,
        isAddressCorrect,
        addressCode,
        clientWmsParams,
    ])

    const separateButtonStyle = useCallback(() => {
        const inputValueNumber = isNaN(parseFloat(inputValue))
            ? 0
            : parseFloat(inputValue)
        const hasQtdeseparado = separationItem.qtdeseparado !== 0
        const isQtdeDifferentSolicAndZero =
            separationItem?.qtdesolic != inputValueNumber &&
            inputValueNumber == 0
        const isObrigLeitor = clientWmsParams?.obrig_leitor === 'T'
        const isObrigLerenderecoSep =
            clientWmsParams?.obrig_lerendereco_sep === 'T'
        const isAddressIncorrect =
            !addressCode?.isPalletCorrect || !addressCode?.isAddressCorrect
        const isEditingSameItem =
            currentSeparationMov?.noosmov === separationItem.noosmov &&
            currentSeparationMov?.itemnoosmov === separationItem.itemnoosmov &&
            currentSeparationMov?.nopro === separationItem.nopro &&
            currentSeparationMov?.gen_noseparamov ===
                separationItem.gen_noseparamov
        const isPartial =
            inputValueNumber > 0 &&
            inputValueNumber != separationItem?.qtdesolic

        if (hasQtdeseparado) {
            return 'flex-1 bg-orange-500'
        }

        if (
            (isObrigLeitor && isQtdeDifferentSolicAndZero) ||
            inputValueNumber == null
        ) {
            return 'flex-1 bg-primary-700 opacity-40'
        }

        if (isObrigLerenderecoSep && isAddressIncorrect) {
            return 'flex-1 bg-primary-700 opacity-40'
        }

        if (!isEditingSameItem && isObrigLerenderecoSep) {
            return 'flex-1 bg-primary-700 opacity-40'
        }

        if (isPartial) {
            return 'flex-1 bg-blue-600'
        }

        return 'flex-1 bg-primary-700'
    }, [
        addressCode,
        separationItem,
        inputValue,
        isLoading,
        currentSeparationMov,
        isPalletCorrect,
        isAddressCorrect,
        clientWmsParams,
    ])

    const handleSeparateItens = async (
        separationMovItem: ISeparationMovItem
    ) => {
        try {
            await separateItensAsync(separationMovItem)
            if (isErrorSeparateItens) {
                return
            }
            // back()
        } catch (error: any) {
            console.log(error.toString())
        }
    }

    const separateButtonAction = useCallback(() => {
        const inputValueNumber = isNaN(parseFloat(inputValue))
            ? 0
            : parseFloat(inputValue)
        const hasQtdeseparado = separationItem.qtdeseparado !== 0
        const isQtdeDifferentSolicAndZero =
            separationItem?.qtdesolic != inputValueNumber &&
            inputValueNumber == 0
        const isObrigLeitor = clientWmsParams?.obrig_leitor === 'T'
        const isObrigLerenderecoSep =
            clientWmsParams?.obrig_lerendereco_sep === 'T'
        const isAddressIncorrect =
            !addressCode?.isPalletCorrect || !addressCode?.isAddressCorrect
        const isEditingSameItem =
            currentSeparationMov?.noosmov === separationItem.noosmov &&
            currentSeparationMov?.itemnoosmov === separationItem.itemnoosmov &&
            currentSeparationMov?.nopro === separationItem.nopro &&
            currentSeparationMov?.gen_noseparamov ===
                separationItem.gen_noseparamov
        const isPartial =
            inputValueNumber > 0 &&
            inputValueNumber != separationItem?.qtdesolic

        if (hasQtdeseparado) {
            handleSeparateItens({
                qtdeseparado: '0',
                nosepara: separationItem.nosepara,
                itemnoosmov: separationItem.itemnoosmov,
                noosmov: separationItem.noosmov,
                nopro: separationItem.nopro,
                gen_noseparamov: separationItem.gen_noseparamov,
            })
            return
        }

        if (
            (isObrigLeitor && isQtdeDifferentSolicAndZero) ||
            inputValueNumber == null
        ) {
            showWarningMessage(
                'Aviso',
                'Obrigatório realizar separação pela leitura de código.'
            )
            return
        }

        if (isObrigLerenderecoSep && isAddressIncorrect) {
            showWarningMessage('Aviso', 'É preciso confirmar o endereço.')
            return
        }

        if (!isEditingSameItem && isObrigLerenderecoSep) {
            showWarningMessage('Aviso', 'Obrigatório seguir ordem dos itens.')
            return
        }

        if (isPartial) {
            setIsPartialConfirmVisible(true)
            return
        }
        handleSeparateItens({
            qtdeseparado: separationItem?.qtdesolic,
            nosepara: separationItem?.nosepara,
            itemnoosmov: separationItem?.itemnoosmov,
            noosmov: separationItem.noosmov,
            nopro: separationItem?.nopro,
            gen_noseparamov: separationItem?.gen_noseparamov,
        })
    }, [
        addressCode,
        separationItem,
        inputValue,
        isLoading,
        currentSeparationMov,
        isPalletCorrect,
        isAddressCorrect,
        clientWmsParams,
    ])

    // useEffect(() => {
    //     console.log('current: ', currentSeparationMov.gen_noseparamov)
    // }, [])

    useEffect(() => {
        // console.log(
        //     'current: ' + currentSeparationMov?.gen_noseparamov,
        //     'new: ' + separationItem.gen_noseparamov,
        //     'input: ' + inputValue
        // )
        const isObrigLeitor = clientWmsParams?.obrig_leitor === 'T'
        const isObrigLerenderecoSep =
            clientWmsParams?.obrig_lerendereco_sep === 'T'
        if (!isObrigLerenderecoSep && !isObrigLeitor) {
            setCurrentSeparationMov(separationItem)
        }
    }, [inputValue])

    useEffect(() => {
        if (addressCode) {
            handleConfirmAddress(addressCode)
        }
    }, [addressCode])

    return (
        <View className={clsx('mb-4 ', {})}>
            <View
                className={clsx('flex-col items-center mb-4', {
                    'opacity-40': !!separationItem.qtdeseparado,
                })}
            >
                <View className="flex-row gap-4 ">
                    {separationItem.nopallet ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle>Pallet:</Card.Subtitle>

                            <Card.Title>{separationItem.nopallet}</Card.Title>
                        </View>
                    ) : null}

                    <View className="flex-row gap-2">
                        <Card.Subtitle>R:</Card.Subtitle>
                        <Card.Title>{separationItem.linha}</Card.Title>
                    </View>

                    <View className="flex-row gap-2">
                        <Card.Subtitle>B:</Card.Subtitle>
                        <Card.Title>{separationItem.bloco}</Card.Title>
                    </View>

                    <View className="flex-row gap-2">
                        <Card.Subtitle>N:</Card.Subtitle>
                        <Card.Title>{separationItem.nivel}</Card.Title>
                    </View>

                    <View className="flex-row gap-2">
                        <Card.Subtitle>A:</Card.Subtitle>
                        <Card.Title>{separationItem.apto}</Card.Title>
                    </View>
                </View>

                {separationItem.noarm ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle>Armazém:</Card.Subtitle>

                        <Card.Title>
                            {separationItem.noarm} -{' '}
                            {separationItem.nomarm
                                .split(' ')
                                .slice(0, 3)
                                .join(' ')}
                        </Card.Title>
                    </View>
                ) : null}
            </View>

            <Card>
                <View
                    className={clsx('gap-4 ', {
                        'opacity-40': !!separationItem.qtdeseparado,
                    })}
                >
                    <View className="flex-row items-center justify-center w-full gap-1 rounded-lg">
                        <Card.Title>ITEM</Card.Title>

                        <Text className="text-[13px] leading-[20px] font-subtitle text-zinc-300">
                            -{' '}
                            {separationsItens.findIndex(
                                (obj) =>
                                    obj.itemnoosmov ===
                                        separationItem.itemnoosmov &&
                                    obj.gen_noseparamov ===
                                        separationItem.gen_noseparamov
                            ) + 1}
                        </Text>
                        <Card.Title> TAREFA</Card.Title>

                        <Text className="text-[13px] leading-[20px] font-subtitle text-zinc-300">
                            - {separationItem.noosmov}
                        </Text>
                    </View>

                    <View
                        className={clsx('flex-1 p-1 rounded-lg', {
                            'bg-yellow-600':
                                separationItem.status == 'P' ||
                                separationItem.status == 'I' ||
                                separationItem.status == null ||
                                separationItem.status == undefined ||
                                separationItem.status != 'OG',
                            'bg-primary-700': separationItem.status == 'OG',
                        })}
                    />

                    {separationItem.nocli ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle className=" text-[13px] leading-[20px] font-subtitle text-zinc-400 ">
                                Cliente:
                            </Card.Subtitle>

                            <Card.Title className="flex-1 text-base text-white font-title">
                                {separationItem.nomcli}
                            </Card.Title>
                        </View>
                    ) : null}

                    {separationItem.nomtransp ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400 ">
                                Transp.:
                            </Card.Subtitle>

                            <Card.Title className="flex-1 text-base text-white font-title">
                                {separationItem.nomtransp}
                            </Card.Title>
                        </View>
                    ) : null}

                    {/* {separationItem.refcli ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Processo:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {separationItem.refcli}
                            </Card.Title>
                        </View>
                    ) : null} */}

                    {separationItem.numarm ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Controle:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {separationItem.numarm}
                            </Card.Title>
                        </View>
                    ) : null}

                    {separationItem.refcli || separationItem.nonf ? (
                        <View className="flex-row justify-between">
                            {separationItem.pedido ? (
                                <View className="flex-row gap-2">
                                    <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                        Pedido:
                                    </Card.Subtitle>

                                    <Card.Title className="text-base text-white font-title">
                                        {separationItem.pedido}
                                    </Card.Title>
                                </View>
                            ) : null}

                            {separationItem.nonf ? (
                                <View className="flex-row gap-2">
                                    <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                        NF:
                                    </Card.Subtitle>

                                    <Card.Title className="text-base text-white font-title">
                                        {separationItem.nonf}
                                    </Card.Title>
                                </View>
                            ) : null}
                        </View>
                    ) : null}

                    {separationItem.codcli ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Cod. cli:
                            </Card.Subtitle>

                            <Card.Title className="flex-1 text-base text-white font-title">
                                {separationItem.codcli}
                            </Card.Title>
                        </View>
                    ) : null}

                    {separationItem.nopro ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Produto:
                            </Card.Subtitle>

                            <Card.Title className="flex-1 text-base text-white font-title">
                                {separationItem.nompro}
                            </Card.Title>
                        </View>
                    ) : null}

                    {separationItem.descricao ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Descricao:
                            </Card.Subtitle>

                            <Card.Title className="flex-1 text-base text-white font-title">
                                {separationItem.descricao}
                            </Card.Title>
                        </View>
                    ) : null}
                </View>
                <View className="flex-row items-center justify-between gap-4">
                    <View className="flex-row items-center flex-1 gap-4">
                        <Card.Subtitle>Qtde solic.: </Card.Subtitle>
                        <Card.Title>
                            {separationItem.qtdesolic} {separationItem.nomun}
                        </Card.Title>

                        <View
                            className={clsx(
                                'flex-row items-center flex-1 gap-4',
                                {
                                    'opacity-40': inputOpacityCondition(),
                                }
                            )}
                        >
                            <Card.Subtitle>Qtde sep.: </Card.Subtitle>
                            <View
                                className={clsx(
                                    'items-center justify-between flex-1 gap-4 p-4 rounded-lg h-14 bg-zinc-800'
                                )}
                            >
                                <TextInput
                                    className={clsx(
                                        'flex-1 text-base font-normal text-white'
                                    )}
                                    editable={inputEditableCondition()}
                                    placeholderTextColor={colors.zinc[400]}
                                    cursorColor={colors.primary[600]}
                                    value={
                                        separationItem.qtdeseparado > 0
                                            ? separationItem.qtdeseparado.toString()
                                            : inputValue
                                    }
                                    onChangeText={inputValueChangeCondition}
                                    onFocus={inputValueFocus}
                                    autoCorrect={false}
                                    autoCapitalize="characters"
                                    returnKeyType="next"
                                    enablesReturnKeyAutomatically
                                    maxLength={20}
                                />
                            </View>
                        </View>
                    </View>
                </View>

                <View className="flex-row justify-between gap-1">
                    <Button
                        icon="barcode"
                        title="Ler codigo"
                        className={readBarcodeButtonStyle()}
                        textClassName="text-sm text-center"
                        onPress={readBarcodeButton}
                        // disabled={
                        //     clientWmsParams?.obrig_leitor != 'T' ? true : false
                        // }
                        // isLoading={isLoading}
                    />

                    <Button
                        icon="map-search-outline"
                        title="Confirmar"
                        className={clsx('flex-1 px-2 bg-yellow-400', {
                            'opacity-40': !!separationItem.qtdeseparado,
                        })}
                        textClassName="text-sm text-center"
                        onPress={confirmAddressButtonAction}
                        disabled={!!separationItem.qtdeseparado}
                        // isLoading={isLoading}
                    />

                    <Button
                        icon="check-circle"
                        title={separateButtonTitle()}
                        className={separateButtonStyle()}
                        textClassName="text-sm text-center"
                        onPress={separateButtonAction}
                        disabled={separateButtonDisable()}
                        isLoading={isPendingSeparateItens}
                    />
                </View>
            </Card>

            <SeparationPartialConfirmModal
                handlePartialConfirm={() => {
                    const inputValueNumber = isNaN(parseFloat(inputValue))
                        ? 0
                        : parseFloat(inputValue)

                    if (inputValueNumber === 0) {
                        showErrorMessage(
                            'Falha',
                            'Quantidade para separar parcialmente inválida'
                        )
                        return
                    }
                    handleSeparateItens({
                        qtdeseparado: inputValueNumber,
                        nosepara: separationItem.nosepara,
                        itemnoosmov: separationItem.itemnoosmov,
                        noosmov: separationItem.noosmov,
                        nopro: separationItem?.nopro,
                        gen_noseparamov: separationItem?.gen_noseparamov,
                    })
                }}
                handleIsPartialConfirmVisible={setIsPartialConfirmVisible}
                isPartialConfirmVisible={isPartialConfirmVisible}
                isLoading={isLoading}
            />
        </View>
    )
}
