import { IPermissions } from '@/contexts/permissions-context'

export function hasPermission(permissions, prefix) {
    // Obter todas as chaves do objeto de permissões
    const keys = Object.keys(permissions)

    // Verificar se qualquer chave que começa com o prefixo tem valor true
    return keys.some(
        (key) => key.startsWith(prefix) && permissions[key] === true
    )
}

export function getFirstPermission(
    permissions: IPermissions,
    prefix: string
): string | null {
    const keys = Object.keys(permissions)
    for (const key of keys) {
        if (key.startsWith(prefix) && permissions[key]) {
            return key
        }
    }
    return null
}

export function getLastPermission(
    permissions: IPermissions,
    prefix: string
): string | null {
    const keys = Object.keys(permissions)
    for (let i = keys.length - 1; i >= 0; i--) {
        const key = keys[i]
        if (key.startsWith(prefix) && permissions[key]) {
            return key
        }
    }
    return null
}
