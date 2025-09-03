import { useSeparations } from '@/hooks/separations/use-separations'
import { ISeparationMovItem } from '@/types/entities/separations'
import { useState } from 'react'

export function useSeparationsController() {
    const [isOptionsModalVisible, setIsOptionsModalVisible] = useState(false)
    const [isConcludeVisible, setIsConcludeVisible] = useState(false)
    const [isRevertVisible, setIsRevertVisible] = useState(false)
    const [isCancelVisible, setIsCancelVisible] = useState(false)

    const {
        separations,
        separationsLength,
        refetchSeparations,
        isFetchingSeparations,
        isErrorSeparations,
        isLoadingSeparations,

        getItensSeparationMovAsync,
        isPendingGetItensSeparationMov,
        isErrorGetItensSeparationMov,
        isSuccessGetItensSeparationMov,

        concludeSeparationAsync,
        isPendingConcludeSeparation,
        isErrorConcludeSeparation,
        isSuccessConcludeSeparation,

        revertSeparationAsync,
        isPendingRevertSeparation,
        isErrorRevertSeparation,
        isSuccessRevertSeparation,

        separateItensAsync,
        isPendingSeparateItens,
        isErrorSeparateItens,
        isSuccessSeparateItens,
    } = useSeparations()

    const revertSeparation = async (nosepara: number) => {
        try {
            await revertSeparationAsync(nosepara)
        } catch (error: any) {
            console.log(error.toString())
        }
    }

    const concludeSeparation = async (nosepara: number) => {
        try {
            console.log({ nosepara })
            await concludeSeparationAsync(nosepara)
        } catch (error: any) {
            console.log(error.toString())
        }
    }

    const separateItens = async (separationMovItem: ISeparationMovItem) => {
        try {
            await separateItensAsync(separationMovItem)
        } catch (error: any) {
            console.log(error.toString())
        }
    }

    const getSeparationMov = async (nosepara: number) => {
        try {
            await getItensSeparationMovAsync(nosepara)
        } catch (error: any) {
            console.log(error.toString())
        }
    }

    return {
        separations,
        separationsLength,
        refetchSeparations,
        isFetchingSeparations,
        isErrorSeparations,
        isLoadingSeparations,

        getItensSeparationMovAsync,
        isPendingGetItensSeparationMov,
        isErrorGetItensSeparationMov,
        isSuccessGetItensSeparationMov,

        concludeSeparationAsync,
        isPendingConcludeSeparation,
        isErrorConcludeSeparation,
        isSuccessConcludeSeparation,

        revertSeparationAsync,
        isPendingRevertSeparation,
        isErrorRevertSeparation,
        isSuccessRevertSeparation,

        separateItensAsync,
        isPendingSeparateItens,
        isErrorSeparateItens,
        isSuccessSeparateItens,

        getSeparationMov,
        revertSeparation,
        concludeSeparation,
        separateItens,

        isOptionsModalVisible,
        setIsOptionsModalVisible,

        isConcludeVisible,
        setIsConcludeVisible,
        isCancelVisible,
        setIsCancelVisible,
        isRevertVisible,
        setIsRevertVisible,
    }
}
