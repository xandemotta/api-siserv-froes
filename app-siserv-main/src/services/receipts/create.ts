import { AppDataSource } from '@/db/source'
import { TABCOMPROVANTE } from '@/db/tables/tabcomprovante'
import { TABUSER } from '@/db/tables/tabuser'
import { httpClient } from '@/lib/axios/http-client'
import { Not } from 'typeorm'

interface IImagesInsert {
    localcompleto?: string | null
    nomearquivo?: string | null
}

export interface IReceiptInsert {
    key?: number | string | null
    nominuta?: number | string | null
    noviagem?: number | null
    id_company?: string
    documentType?: string | null
    imagens?: IImagesInsert[] | null
    isThirdParty?: boolean
}

export async function create(receiptData: IReceiptInsert) {
    const {
        key,
        noviagem,
        nominuta,
        id_company,
        documentType,
        imagens,
        isThirdParty,
    } = receiptData

    const where = isThirdParty
        ? { third_party: true }
        : { access_token: Not(null) as unknown as string }
    const user = await AppDataSource.getRepository(TABUSER).findOne({
        where,
        order: {
            last_login: 'DESC',
        },
    })

    if (user?.user_type === 'DRIVER' || isThirdParty) {
        const receiptRepository = AppDataSource.getRepository(TABCOMPROVANTE)
        const result = await Promise.all(
            imagens?.map(async (image) => {
                let newReceipt: any = {
                    id_company,
                    id_user: user?.id_user,
                    noviagem,
                    nominuta,
                    key,
                    documentType,
                    localcompleto: image?.localcompleto,
                    nomearquivo: image?.nomearquivo,
                }
                const newReceiptToSave = new TABCOMPROVANTE()
                Object.assign(newReceiptToSave, newReceipt)
                const newReceiptResult =
                    await receiptRepository.save(newReceiptToSave)
                return newReceiptResult
            })
        )

        return result
    }

    const request = {
        key,
        documentType,
        imagens,
    }

    const { data } = await httpClient.post(
        '/comprovantesLista/inserir',
        request
    )

    // console.log('TABCOMPROVANTE: ', data ?? [])

    return data ?? []
}
