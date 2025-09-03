export function encryptASCIIJson(json, offset = 20) {
    // Converte o JSON para uma string
    const jsonString = JSON.stringify(json)

    // Transforma cada caractere da string JSON
    const encryptedString = jsonString
        .split('')
        .map((char) => {
            // Converte o caractere para ASCII, aplica o deslocamento, e converte de volta para caractere
            return String.fromCharCode(char.charCodeAt(0) + offset)
        })
        .join('')

    return encryptedString
}

export function decryptASCIIJson(encryptedString: any, offset = 20) {
    // Reverse the encryption by shifting each character back by the offset
    const decryptedString = encryptedString
        .split('')
        .map((char) => String.fromCharCode(char.charCodeAt(0) - offset))
        .join('')

    // Parse the decrypted JSON string back to an object
    return JSON.parse(decryptedString)
}
