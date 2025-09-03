import { IAddress } from '@/types/entities/address'
import { ITask } from '@/types/entities/tasks'
import { create } from 'zustand'

interface ICurrentTaskStore {
    currentTask: ITask | null
    setCurrentTask: (newAddress: ITask) => void
}

export const useCurrentTaskStore = create<ICurrentTaskStore>((set) => ({
    currentTask: null,
    setCurrentTask: (newTask) => set({ currentTask: newTask }),
}))
