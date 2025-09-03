import { useMutation, useQuery } from '@tanstack/react-query'

import { separationsService } from '@/services/separations'
import { queryClient } from '@/lib/react-query/query-client'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { useSeparationsSerialsStorage } from './use-separations-serials-itens-storage'
import { IGetSeparationMovItemSerial } from '@/types/entities/separations'
import { useEffect, useMemo } from 'react'

export function useSeparationsSerialsItens(getAllSerialItens: any) {
    const [separationsSerialsMMKV, setSeparationsSerialsMMKV] =
        useSeparationsSerialsStorage()

    const storeSeparationsSerialStorage = async (serial: any) => {
        try {
            let stored = getMMKV_Serials()
            const index = stored.findIndex((item) => item.id == serial.id)

            if (index !== -1) {
                stored[index] = serial
                setMMKV_Serials(stored)
                return stored[index]
            }

            stored.push(serial)

            console.log(stored)
            setMMKV_Serials(stored)
            return serial
        } catch (error) {
            console.log(error.toString())
            showErrorMessage(
                'Falha',
                'Não foi possível salvar serial. Por favor tente novamente.'
            )
        }
    }

    const deleteSeparationsSerialStorage = (
        serial: IGetSeparationMovItemSerial
    ) => {
        try {
            const stored = getMMKV_Serials()
            const updated = stored.filter((item) => item.id !== serial.id)
            setMMKV_Serials(updated)
        } catch (error) {
            console.log(error.toString())
            showErrorMessage(
                'Falha',
                'Não foi possível excluir. Por favor tente novamente.'
            )
        }
    }

    const deleteAllSeparationsSerialStorage = () => {
        try {
            setMMKV_Serials([])
        } catch (error) {
            showErrorMessage(
                'Error',
                'Falha ao excluir imagens, por favor tente novamente.'
            )

            return
        }
    }

    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/separacoes/serial/listarItens', getAllSerialItens],
        queryFn: () => separationsService.getAllSerialItens(getAllSerialItens),
    })

    const getMMKV_Serials = () => {
        let serialsString = separationsSerialsMMKV
        let serialsData = JSON.parse(serialsString)
        return serialsData
    }

    const setMMKV_Serials = (data: any) => {
        let updatedSerials = JSON.stringify(data)
        setSeparationsSerialsMMKV(updatedSerials)
    }

    const separationsSerialStorage = JSON.parse(separationsSerialsMMKV)

    // console.log(JSON.stringify(separationsSerialStorage, null, 2))

    // const separationsSerialStorage = useMemo(() => {
    //     const storedSerials = JSON.parse(separationsSerialsMMKV)
    //     const filteredSerials = storedSerials.filter(
    //         (item) =>
    //             item.nosepara == getAllSerialItens.nosepara &&
    //             item.noosmov == getAllSerialItens.noosmov
    //         // item.itemnoosmov == getAllSerialItens.itemnoosmov
    //     )
    //     return filteredSerials
    // }, [
    //     data,
    //     setSeparationsSerialsMMKV,
    //     separationsSerialsMMKV,
    //     deleteAllSeparationsSerialStorage,
    //     deleteSeparationsSerialStorage,
    //     storeSeparationsSerialStorage,
    //     getAllSerialItens,
    // ])

    const {
        mutateAsync: insertSeparationSerialItensAsync,
        isPending: isPendingInsertSeparationSerialItens,
        isError: isErrorInsertSeparationSerialItens,
        isSuccess: isSuccessInsertSeparationSerialItens,
    } = useMutation({
        mutationFn: async (insertSerialItens: any) => {
            return separationsService.insertSerialItens(insertSerialItens)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/separacoes/serial/listarItens', getAllSerialItens],
            })

            console.log('Sucesso!', `Serial atualizado.`)
            showSuccessMessage('Sucesso!', `Serial atualizado.`)
        },
        onError: (error: any) => {
            console.log(
                'Falha.',
                `Serial não atualizado. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
            showErrorMessage(
                'Falha na comunicação!',
                `Serial não atualizado. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    const {
        mutateAsync: revertSeparationSerialItensAsync,
        isPending: isPendingRevertSeparationSerialItens,
        isError: isErrorRevertSeparationSerialItens,
        isSuccess: isSuccessRevertSeparationSerialItens,
    } = useMutation({
        mutationFn: async (revertSerialItens: any) => {
            return separationsService.revertSerialItens(revertSerialItens)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/separacoes/serial/listarItens', getAllSerialItens],
            })

            console.log('Sucesso!', `Serial revertido.`)
            showSuccessMessage('Sucesso!', `Serial revertido.`)
        },
        onError: (error: any) => {
            console.log(
                'Falha.',
                `Serial não revertido. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
            showErrorMessage(
                'Falha na comunicação!',
                `Serial não revertido. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    return {
        separationsSerialStorage,
        storeSeparationsSerialStorage,
        deleteSeparationsSerialStorage,
        deleteAllSeparationsSerialStorage,

        getMMKV_Serials,
        setMMKV_Serials,

        separationSerialsItens: data ?? [],
        separationSerialsItensLength: data ? data?.length : 0,
        refetchSeparationSerialsItens: refetch,
        isFetchingSeparationSerialsItens: isFetching,
        isErrorSeparationSerialsItens: isError,
        isLoadingSeparationSerialsItens: isLoading,

        insertSeparationSerialItensAsync,
        isPendingInsertSeparationSerialItens,
        isErrorInsertSeparationSerialItens,
        isSuccessInsertSeparationSerialItens,

        revertSeparationSerialItensAsync,
        isPendingRevertSeparationSerialItens,
        isErrorRevertSeparationSerialItens,
        isSuccessRevertSeparationSerialItens,
    }
}
