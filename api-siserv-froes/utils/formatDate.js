async function twoDigitMonthAbrev(date) {
    try {
        const months = [
            'JAN',
            'FEB',
            'MAR',
            'APR',
            'MAY',
            'JUN',
            'JUL',
            'AUG',
            'SEP',
            'OCT',
            'NOV',
            'DEC',
        ]

        const day = String(date.getDate()).padStart(2, '0')
        const monthAbbrev = months[date.getMonth()]
        const year = String(date.getFullYear()).slice(-2)

        return `${day}-${monthAbbrev}-${year}`
    } catch (e) {
        return e
    }
}

async function monthAbrevAndTime(date) {
    try {
        const months = [
            'JAN',
            'FEB',
            'MAR',
            'APR',
            'MAY',
            'JUN',
            'JUL',
            'AUG',
            'SEP',
            'OCT',
            'NOV',
            'DEC',
        ]

        const day = String(date.getDate()).padStart(2, '0')
        const monthAbbrev = months[date.getMonth()]
        const year = String(date.getFullYear()).slice(-2)

        const hours = date.getHours()
        const minutes = date.getMinutes()

        return `${day}-${monthAbbrev}-${year} ${hours}:${minutes}`
    } catch (e) {
        return e
    }
}

async function dateAndTime(date) {
    try {
        const local_date = date.toLocaleDateString('pt-BR')

        const hours = date.getHours()
        const minutes = date.getMinutes()
        const seconds = date.getSeconds()

        return `${local_date} ${hours}:${minutes}:${seconds}`
    } catch (e) {
        return e
    }
}

async function dateFirebird(date) {
    try {
        const local_date = date.toLocaleDateString('en-US')

        return `${local_date}`
    } catch (e) {
        return e
    }
}

async function dateObject(date) {
    try {
        // Split the date string into day, month, and year components
        var dateComponents = date.split('/')
        var day = parseInt(dateComponents[0], 10)
        var month = parseInt(dateComponents[1], 10) - 1 // Months are 0-based in JavaScript, so subtract 1
        var year = parseInt(dateComponents[2], 10)

        // Create a JavaScript Date object
        var dateObject = new Date(year, month, day)

        return dateObject
    } catch (e) {
        return e
    }
}

async function dateString(date) {
    try {
        var day = date.getDate()
        var month = date.getMonth() + 1 // Add 1 to get the month (1-12)
        var year = date.getFullYear()

        // Ensure day and month are formatted with leading zeros if necessary
        var formattedDay = day < 10 ? '0' + day : day
        var formattedMonth = month < 10 ? '0' + month : month

        var dateString = formattedDay + '/' + formattedMonth + '/' + year

        return dateString
    } catch (e) {
        return e
    }
}

function formatDateTimeFirebird(date) {
    const pad = (number) => (number < 10 ? '0' : '') + number

    const year = date.getFullYear()
    const month = pad(date.getMonth() + 1)
    const day = pad(date.getDate())
    const hours = pad(date.getHours())
    const minutes = pad(date.getMinutes())
    const seconds = pad(date.getSeconds())

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
}

export { twoDigitMonthAbrev }
export { monthAbrevAndTime }
export { dateAndTime }
export { dateFirebird }
export { dateObject }
export { dateString }
export { formatDateTimeFirebird }
