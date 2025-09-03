import { address } from './address'
import { get } from './get'
import { getAll } from './getAll'
import { getAllProducts } from './getAllProducts'
import { getAllTransfers } from './getAllTransfers'
import { transfer } from './transfer'

export const palletsService = {
    get,
    getAll,
    address,
    transfer,
    getAllProducts,
    getAllTransfers,
}
