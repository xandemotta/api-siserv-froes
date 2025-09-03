import { IAddress } from '@/types/entities/address'
import { create } from 'zustand'

interface IAddressStore {
    address: IAddress[]
    setAddress: (newAddress: IAddress[]) => void
    addressLength: number
    setAddressLength: (length: number) => void
    isFetching: boolean
    setIsFetching: (isFetching: boolean) => void
    isError: boolean
    setIsError: (isError: boolean) => void
    isLoading: boolean
    setIsLoading: (isLoading: boolean) => void
}

export const useAddressStore = create<IAddressStore>((set) => ({
    address: [],
    setAddress: (newAddress) => set({ address: newAddress }),
    addressLength: 0,
    setAddressLength: (length) => set({ addressLength: length }),
    isFetching: false,
    setIsFetching: (isFetching) => set({ isFetching }),
    isError: false,
    setIsError: (isError) => set({ isError }),
    isLoading: false,
    setIsLoading: (isLoading) => set({ isLoading }),
}))
