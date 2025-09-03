export async function upload(fileLocation: string) {
    try {
        const mimeTypes: { [key: string]: string } = {
            txt: 'text/plain',
            jpg: 'image/jpeg',
            jpeg: 'image/jpeg',
            png: 'image/png',
        }
        const { filename, extension } = getFileExtensionAndName(fileLocation)

        const mimeType =
            extension && mimeTypes[extension]
                ? mimeTypes[extension]
                : 'application/octet-stream'

        const formData = new FormData()
        formData.append('files', {
            uri: fileLocation,
            name: `${filename}`,
            type: mimeType,
        } as any)

        const response = await fetch(
            'http://mmsoftwares.ddns.net:4324/fileupload',
            {
                method: 'POST',
                body: formData,
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            }
        )

        if (!response.ok) {
            throw new Error('Image upload failed')
        }

        const responseData = await response.json()
        return { filename: responseData[0].name, url: responseData[0].url }
    } catch (error: any) {
        console.log(error)
        return error
    }
}

export function getFileExtensionAndName(fileLocation: string): {
    extension: string
    filename: string
} {
    const parts = fileLocation.split('/')
    const filename = parts[parts.length - 1]
    const filenameParts = filename.split('.')
    const extension = filenameParts[filenameParts.length - 1]
    return { extension, filename }
}
