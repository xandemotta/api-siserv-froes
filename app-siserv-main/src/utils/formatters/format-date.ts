export function formatDate(value: Date | string) {
    return new Date(value).toLocaleDateString('pt-BR')
}

export function formatDateISO(date: Date) {
    const year = String(date.getFullYear())
    const month = String(date.getMonth() + 1).padStart(2, '0') // Adding 1 because getMonth() returns zero-based month
    const day = String(date.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
}
