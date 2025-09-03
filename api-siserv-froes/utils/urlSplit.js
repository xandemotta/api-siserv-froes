function urlSplit(url) {
    let parts = url.split('/')
    let lastPart = parts.pop()
    return lastPart
}

function urlJoin(url) {
    let parts = url.split('/')
    parts.pop()
    let concatUrl = parts.join('/')
    return concatUrl
}

export { urlSplit, urlJoin }
