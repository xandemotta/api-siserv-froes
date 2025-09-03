import pako from 'pako'

export function compressBase64(base64: string): string {
    const compressed = pako.deflate(Buffer.from(base64, 'base64'))
    return Buffer.from(compressed).toString('base64')
}

export function decompressBase64(compressedBase64: string): string {
    const buffer = Buffer.from(compressedBase64, 'base64')
    const decompressed = pako.inflate(buffer, { to: 'string' })
    return decompressed
}
