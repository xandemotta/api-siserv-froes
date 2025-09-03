import { useMutation, useQuery } from '@tanstack/react-query'
import { packingsService } from '@/services/packings'
import { IPackingCheckVolume } from '@/types/entities/packing'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { queryClient } from '@/lib/react-query/query-client'
import { usePackingVolumesStorage } from './use-packings-volumes-storage'

export function usePackingsVolumes(noosmovtransp: number, noosmov: number) {
    const [packingVolumesMMKV, setPackingVolumesMMKV] =
        usePackingVolumesStorage()

    const storeVolumeInStorage = async (serial: any) => {
        try {
            let stored = getMMKV_PackingVolumes()
            const index = stored.findIndex((item) => item.id == serial.id)

            if (index !== -1) {
                stored[index] = serial
                setMMKV_PackingVolumes(stored)
                return stored[index]
            }

            stored.push(serial)
            setMMKV_PackingVolumes(stored)
            return serial
        } catch (error) {
            console.log(error.toString())
            showErrorMessage(
                'Falha',
                'Não foi possível salvar serial. Por favor tente novamente.'
            )
        }
    }

    const deletePackingVolumesInStorage = (noserialvolume: any) => {
        try {
            const stored = getMMKV_PackingVolumes()
            const updated = stored.filter(
                (item) => item.noserialvolume !== noserialvolume
            )
            setMMKV_PackingVolumes(updated)
        } catch (error) {
            console.log(error.toString())
            showErrorMessage(
                'Falha',
                'Não foi possível excluir. Por favor tente novamente.'
            )
        }
    }

    const deleteAllPackingVolumesInStorage = () => {
        try {
            setMMKV_PackingVolumes([])
        } catch (error) {
            showErrorMessage(
                'Error',
                'Falha ao excluir imagens, por favor tente novamente.'
            )

            return
        }
    }

    const getMMKV_PackingVolumes = () => {
        let volumesString = packingVolumesMMKV
        let volumesData = JSON.parse(volumesString)
        return volumesData
    }

    const setMMKV_PackingVolumes = (data: any) => {
        let updatedPackingVolumes = JSON.stringify(data)
        setPackingVolumesMMKV(updatedPackingVolumes)
    }

    const packingVolumesStorage = JSON.parse(packingVolumesMMKV)

    // console.log(JSON.stringify(packingVolumesStorage, null, 2))

    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/romaneios/volumes/listar', noosmovtransp, noosmov],
        queryFn: () => packingsService.getVolumes(noosmovtransp, noosmov),
    })

    const {
        mutateAsync: checkVolumeAsync,
        isPending: isPendingCheckVolume,
        isError: isErrorCheckVolume,
        isSuccess: isSuccessCheckVolume,
    } = useMutation({
        mutationFn: async (checkVolume: IPackingCheckVolume) => {
            return packingsService.checkVolumes(checkVolume)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/romaneios/volumes/listar', noosmovtransp, noosmov],
            })

            if (data.noserialvolume == null) {
                showErrorMessage(
                    'Falha.',
                    `Serial não encontrado para esta tarefa. Por favor tente novamente.`
                )
                return
            }

            console.log('Serial consultado.')
            showSuccessMessage('Serial consultado.')
        },
        onError: (error: any) => {
            console.log(
                'Falha.',
                `Serial não encontrado. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
            showErrorMessage(
                'Falha na comunicação!',
                `Serial não encontrado. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    return {
        packingVolumesStorage,
        storeVolumeInStorage,
        deletePackingVolumesInStorage,
        deleteAllPackingVolumesInStorage,

        getMMKV_PackingVolumes,
        setMMKV_PackingVolumes,

        packingsVolumes: data ?? [],
        packingsVolumesLength: data ? data?.length : 0,
        refetchPackingsVolumes: refetch,
        isFetchingPackingsVolumes: isFetching,
        isErrorPackingsVolumes: isError,
        isLoadingPackingsVolumes: isLoading,

        checkVolumeAsync,
        isPendingCheckVolume,
        isErrorCheckVolume,
        isSuccessCheckVolume,
    }
}
