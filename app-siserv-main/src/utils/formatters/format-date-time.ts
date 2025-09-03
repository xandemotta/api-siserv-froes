export function formatDateTime(value: Date | string) {
    return new Date(value).toLocaleString('pt-BR')
}

export function dateAndTime(date: Date) {
    try {
        const local_date = date.toLocaleDateString('pt-BR')

        const hours = date.getHours()
        const minutes = date.getMinutes()
        const seconds = date.getSeconds()

        return `${local_date} ${hours}:${minutes}:${seconds}` as string
    } catch (e) {
        return e
    }
}

// export function formatDateTimeString(dateString: string) {
//     const date = new Date(dateString)

//     const year = date.getFullYear()
//     const month = ('0' + (date.getMonth() + 1)).slice(-2) // Months are zero based
//     const day = ('0' + date.getDate()).slice(-2)
//     const hours = ('0' + date.getHours()).slice(-2)
//     const minutes = ('0' + date.getMinutes()).slice(-2)
//     const seconds = ('0' + date.getSeconds()).slice(-2)

//     const formattedDateTime = `${year}/${month}/${day} ${hours}:${minutes}:${seconds}`

//     return formattedDateTime
// }

export function dateLocaleToISOString(date: Date) {
    const tempDateString = formatDateTimeStringNormal(date.toString())
    const [day, month, yearAndTime] = tempDateString.split('/')
    const [year, time] = yearAndTime.split(' ')
    const newDate = new Date(`${year}-${month}-${day}T${time}:00`)

    newDate.setHours(newDate.getHours() - 3)
    const isoString = newDate.toISOString()
    return isoString
}

export function formatDateTimeString(dateString: string) {
    const date = new Date(dateString)

    date.setHours(date.getHours() + 3)

    const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        // second: '2-digit',
        hour12: false,
    }

    const formattedDateTime = date
        .toLocaleString('pt-BR', options)
        .replace(',', '')

    return formattedDateTime
}

export function formatDateTimeStringNormal(dateString: string) {
    const date = new Date(dateString)

    date.setHours(date.getHours())

    const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        // second: '2-digit',
        hour12: false,
    }

    const formattedDateTime = date
        .toLocaleString('pt-BR', options)
        .replace(',', '')

    return formattedDateTime
}

export function formatDateToSQL(date: Date) {
    const pad = (number: number) => (number < 10 ? '0' : '') + number

    const year = date.getFullYear()
    const month = pad(date.getMonth() + 1)
    const day = pad(date.getDate())
    var hours = pad(date.getHours())
    const minutes = pad(date.getMinutes())
    const seconds = pad(date.getSeconds())

    if (hours >= '24') {
        hours = '00'
    }

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
}

export function formatDateTimeStamp(date: Date, fullYear?: boolean) {
    let year

    const pad = (number: number) => (number < 10 ? '0' : '') + number

    if (fullYear == false) {
        year = String(date.getFullYear()).slice(-2)
    } else {
        year = date.getFullYear()
    }
    const month = pad(date.getMonth() + 1)
    const day = pad(date.getDate())
    const hours = pad(date.getHours())
    const minutes = pad(date.getMinutes())
    const seconds = pad(date.getSeconds())

    return `${year}${month}${day}${hours}${minutes}${seconds}`
}

export function getDateTimeStringFields(dateString: string) {
    const date = new Date(dateString)

    // Add 3 hours to the date
    date.setHours(date.getHours() + 3)

    const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
    }

    const formattedDateTime = date
        .toLocaleString('pt-BR', options)
        .replace(',', '')

    const [datePart, timePart] = formattedDateTime.split(' ')

    return {
        date: datePart,
        time: timePart,
    }
}
