async function uploadFile(fileLocation) {
    try {
        const mimeTypes = {
            txt: 'text/plain',
            jpg: 'image/jpeg',
            jpeg: 'image/jpeg',
            png: 'image/png',
            pdf: 'application/pdf',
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
        })

        const response = await fetch(
            'https://api-siserv-auth-f1qf.onrender.com' + '/fileupload',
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
        return {
            name: responseData[0].name,
            url: responseData[0].url,
            type: responseData[0].type,
        }
    } catch (error) {
        console.log(error)
        return error
    }
}

async function getFileExtensionAndName(fileLocation) {
    const parts = fileLocation.split('/')
    const filename = parts[parts.length - 1]
    const filenameParts = filename.split('.')
    const extension = filenameParts[filenameParts.length - 1]
    return { extension, filename }
}

export { uploadFile }
