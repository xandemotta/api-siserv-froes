import { useMutation } from '@tanstack/react-query'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { receiptsService } from '@/services/receipts'
import { IReceiptInsert } from '@/services/receipts/create'

export function useReceiptController() {
    const {
        mutateAsync: insertReceiptMutateAsync,
        isPending: isPendingInsertReceipt,
        isError: isErrorInsertReceipt,
        isSuccess: isSuccessInsertReceipt,
    } = useMutation({
        mutationFn: async (receipt: IReceiptInsert) => {
            return receiptsService.create(receipt)
        },
        onSuccess: (data) => {
            showSuccessMessage(`Comprovante enviado!`)
        },
        onError: (error: any) => {
            console.log(error?.response?.data?.data?.message ?? error)
            showErrorMessage(
                'Falha na comunicação',
                `Motivo: ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    return {
        insertReceiptMutateAsync,
        isPendingInsertReceipt,
        isErrorInsertReceipt,
        isSuccessInsertReceipt,
    }
}
