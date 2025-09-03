import { conclude } from './conclude'
import { getItens } from './getItens'
import { getAll } from './getAll'
import { revert } from './revert'
import { separate } from './separate'
import { getSerial } from './getSerial'
import { updateSerial } from './updateSerial'
import { getAllSerial } from './getAllSerials'
import { getAllSerialItens } from './getAllSerialsItens'
import { insertSerialItens } from './insertSerialItens'
import { revertSerialItens } from './revertSerialItens'

export const separationsService = {
    getItens,
    getAll,
    getSerial,
    getAllSerial,
    getAllSerialItens,
    insertSerialItens,
    revertSerialItens,
    updateSerial,
    revert,
    conclude,
    separate,
}
