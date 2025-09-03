import { checkVolumes } from './checkVolumes'
import { concludeCheck } from './concludeCheck'
import { getAll } from './getAll'
import { getItens } from './getItens'
import { getVolumes } from './getVolumes'
import { update } from './update'

export const packingsService = {
    getAll,
    update,
    getItens,
    getVolumes,
    checkVolumes,
    concludeCheck,
}
