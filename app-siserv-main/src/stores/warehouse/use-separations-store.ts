import { showErrorMessage } from '@/lib/toast/toasts'
import { ISeparationMovItemSerial } from '@/types/entities/separations'
import { create } from 'zustand'

interface ISeparationMovCodeStore {
    separationMovCode: ISeparationMovItemSerial[]
    setSeparationMovCode: (newMovCode: ISeparationMovItemSerial[]) => void
    addSeparationMovCode: (newItem: ISeparationMovItemSerial) => void
}

export const useSeparationMovCodeStore = create<ISeparationMovCodeStore>(
    (set) => ({
        separationMovCode: [],
        setSeparationMovCode: (newMovCode) =>
            set({ separationMovCode: newMovCode }),
        addSeparationMovCode: (newItem) =>
            set((state) => {
                // const exists = state.separationMovCode.some(
                //     (item) => item.noserial === newItem.noserial
                // )

                // if (exists) {
                //     showErrorMessage('Falha.', `Serial já listado.`)
                //     return state
                // }

                return {
                    separationMovCode: [...state.separationMovCode, newItem],
                }
            }),
    })
)
