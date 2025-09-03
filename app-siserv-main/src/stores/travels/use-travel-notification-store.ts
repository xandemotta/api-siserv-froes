import { create } from 'zustand'

interface ITravelNotification {
    lastNotifiedTravel: number | null
    updateLastNotifiedTravel: (noviagem: number) => void
}

export const useTravelNotificationStore = create<ITravelNotification>(
    (set) => ({
        lastNotifiedTravel: null,
        updateLastNotifiedTravel: (noviagem) =>
            set({ lastNotifiedTravel: noviagem }),
    })
)
