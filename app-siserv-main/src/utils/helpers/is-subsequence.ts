export function isSubsequence(title, search) {
    let searchIndex = 0

    for (let i = 0; i < title.length && searchIndex < search.length; i++) {
        if (title[i] === search[searchIndex]) {
            searchIndex++
        }
    }

    return searchIndex === search.length
}
