export function newAbortSignal(timeoutMs) {
    const abortController = new AbortController()
    setTimeout(() => {
        abortController.abort()
        console.log('abortando requisição.')
    }, timeoutMs || 0)

    return abortController.signal
}
