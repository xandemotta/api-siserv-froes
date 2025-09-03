export function dateInFirebird(date: Date) {
    try {
        const local_date = date.toLocaleDateString('en-US')

        return `${local_date}`
    } catch (e) {
        return e
    }
}

export function dateInFirebirdWithMinutes(currentDateEN: Date) {
    let dateStringEN = currentDateEN.toLocaleDateString('en-US')

    // Get current time in 'pt-BR' format
    let currentDatePT = new Date()
    let timeStringPT = currentDatePT.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    })

    // Combine date and time
    return `${dateStringEN} ${timeStringPT}`
}
