import React, { createContext, useContext, useState } from 'react'

interface ThirdPartyContextType {
    isThirdParty: boolean
    setIsThirdParty: (useLocal: boolean) => void
}

export const ThirdPartyContext = createContext<
    ThirdPartyContextType | undefined
>(undefined)

export function ThirdPartyProvider({
    children,
}: {
    children: React.ReactNode
}) {
    const [isThirdParty, setIsThirdParty] = useState(false)

    return (
        <ThirdPartyContext.Provider value={{ isThirdParty, setIsThirdParty }}>
            {children}
        </ThirdPartyContext.Provider>
    )
}

export const useThirdParty = () => {
    const context = useContext(ThirdPartyContext)
    if (!context) {
        throw new Error(
            'useThirdParty must be used within a ThirdPartyProvider'
        )
    }
    return context
}
