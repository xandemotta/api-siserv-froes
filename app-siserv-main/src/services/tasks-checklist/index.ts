import { conclude } from './conclude'
import { getAll } from './getAll'
import { getAllItens } from './getAllItens'

import { revert } from './revert'
import { save } from './save'

export const taskChecklistService = {
    getAll,
    getAllItens,
    conclude,
    revert,
    save,
}
