import { createRequire } from 'module'
import path from 'path'

const modulesPath = path.resolve(process.cwd(), 'node_modules')
const require = createRequire(modulesPath)
var SpellChecker = require('simple-spellchecker')

// Function to calculate Levenshtein distance between two words
function levenshteinDistance(a, b) {
    try {
        if (a.length === 0) return b.length
        if (b.length === 0) return a.length

        const matrix = Array.from(Array(a.length + 1), () =>
            Array(b.length + 1)
        )

        for (let i = 0; i <= a.length; i++) {
            matrix[i][0] = i
        }
        for (let j = 0; j <= b.length; j++) {
            matrix[0][j] = j
        }

        for (let i = 1; i <= a.length; i++) {
            for (let j = 1; j <= b.length; j++) {
                const cost = a[i - 1] === b[j - 1] ? 0 : 1
                matrix[i][j] = Math.min(
                    matrix[i - 1][j] + 1, // Deletion
                    matrix[i][j - 1] + 1, // Insertion
                    matrix[i - 1][j - 1] + cost // Substitution
                )
            }
        }

        return matrix[a.length][b.length]
    } catch (err) {
        return err
    }
}

async function isMisspelled(word, dictionary) {
    return !(await dictionary.spellCheck(word))
}

// Function to get the closest match for a misspelled word
async function getClosestMatch(word, dictionary) {
    const suggestions = await dictionary.getSuggestions(word)
    if (suggestions.length === 0) {
        return word // If no suggestions are found, return the original word
    }

    let closestMatch = suggestions[0] // Default to the first suggestion
    let minDistance = levenshteinDistance(word, suggestions[0])

    for (let i = 1; i < suggestions.length; i++) {
        const distance = levenshteinDistance(word, suggestions[i])
        if (distance < minDistance) {
            minDistance = distance
            closestMatch = suggestions[i]
        }
    }

    return closestMatch
}

function removeLinesWithOnlySymbols(textArray) {
    const filteredArray = textArray.filter((line) => !/^[|:()\s]+$/.test(line))

    return filteredArray
}

// Function to correct a line of text
async function correctLine(line, dictionary) {
    const words = line.split(/\s+/)
    const correctedWords = await Promise.all(
        words.map(async (word) => {
            if (await isMisspelled(word, dictionary)) {
                return await getClosestMatch(word, dictionary)
            }
            return word
        })
    )
    return correctedWords.join(' ')
}

async function getCorrectedText(wordlist, lines) {
    return new Promise(async (resolve) => {
        await SpellChecker.getDictionary(
            'pt-BR',
            async function (err, dictionary) {
                if (!err) {
                    await dictionary.setWordlist(wordlist)

                    const correctedText = await Promise.all(
                        lines.map(async (line) => {
                            return await correctLine(line, dictionary)
                        })
                    )
                    resolve(correctedText)
                }
            }
        )
    })
}

function removeSpecialCharacters(str) {
    return str
        .replace(/[^a-zA-Z0-9À-ÿ\s]/g, '') // Remove tudo menos alfanuméricos e acentos
        .replace(/\s+/g, ' ') // Remove espaços adicionais
        .trim()
    // .split(' ')
    // .slice(0, 4)
    // .join(' ')
}

/**
 * Limpa os campos desejados do resultado de uma query pra não retornar caracteres especiais .
 *
 * @param {Array} result - Um array de objetos no resultado.
 * @param {Array} fieldsToClean - Um array de nome dos campos.
 * @returns {Array} Um array do resultado com os campos limpos.
 */
function cleanResultFields(result, fieldsToClean = []) {
    if (!Array.isArray(result)) {
        return result
    }
    return result.map((row) => {
        const cleanedRow = { ...row }
        const lowerCasedFields = fieldsToClean.map((field) =>
            field.toLowerCase()
        )
        lowerCasedFields.forEach((field) => {
            if (cleanedRow[field] && typeof cleanedRow[field] === 'string') {
                cleanedRow[field] = removeSpecialCharacters(cleanedRow[field])
            }
        })
        return cleanedRow
    })
}

export { removeSpecialCharacters, cleanResultFields }
export { levenshteinDistance }
export { getClosestMatch }
export { correctLine }
export { getCorrectedText }
export { removeLinesWithOnlySymbols }
