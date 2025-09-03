import { useMutation } from '@tanstack/react-query'

import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { refuellingsService } from '@/services/refuellings'
import { IRefuelling } from '@/types/entities/refuelling'
import { queryClient } from '@/lib/react-query/query-client'

export function useRefuellingsController() {

	const {
		mutateAsync: createRefuellingMutateAsync,
		isPending: isPendingCreateRefuelling,
		isError: isErrorCreateRefuelling,
		isSuccess: isSuccessCreateRefuelling,
		} = useMutation({
		mutationFn: async (refuelling: IRefuelling) => {
			return refuellingsService.create(refuelling)
		},
		 onSuccess: (data) => {
						queryClient.invalidateQueries({
										queryKey: ['/viagem/listarViagens'],
						})
	
						queryClient.invalidateQueries({
										queryKey: ['/viagem/listarItensEtapa', data?.noviagem],
						})
	
						queryClient.invalidateQueries({
										queryKey: ['/viagem/listarItensEtapaResp', data?.noviagem],
						})
						showSuccessMessage('Abastecimento criado com sucesso!')
		 },
		onError: (error: any) => {
			 console.log('createRefuellingMutateAsync', error)
			 showErrorMessage(
					 'Falha ao cadastrar abastecimento. Por favor atualize a tela e tente novamente.'
			 )
		},
	})

	return {
		createRefuellingMutateAsync,
		isPendingCreateRefuelling,
		isErrorCreateRefuelling,
		isSuccessCreateRefuelling
	}

}
