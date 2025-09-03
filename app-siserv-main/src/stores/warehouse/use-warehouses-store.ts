import { IWarehouse } from '@/types/entities/address'
import { create } from 'zustand'

interface IWarehouseStore {
    warehouses: IWarehouse[]
    setWarehouses: (newWarehouse: IWarehouse[]) => void
    warehousesLength: number
    setWarehousesLength: (length: number) => void
    isFetching: boolean
    setIsFetching: (isFetching: boolean) => void
    isError: boolean
    setIsError: (isError: boolean) => void
    isLoading: boolean
    setIsLoading: (isLoading: boolean) => void
}

export const useWarehousesStore = create<IWarehouseStore>((set) => ({
    warehouses: [],
    setWarehouses: (newWarehouse) => set({ warehouses: newWarehouse }),
    warehousesLength: 0,
    setWarehousesLength: (length) => set({ warehousesLength: length }),
    isFetching: false,
    setIsFetching: (isFetching) => set({ isFetching }),
    isError: false,
    setIsError: (isError) => set({ isError }),
    isLoading: false,
    setIsLoading: (isLoading) => set({ isLoading }),
}))
