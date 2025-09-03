import QRCode from 'qrcode'

async function generateQRCode(req, res) {
    const { text } = req.query

    if (!text) {
        return res.status(400).send('O parâmetro "text" é obrigatório.')
    }

    try {
        const qrCodeBuffer = await QRCode.toBuffer(text, {
            errorCorrectionLevel: 'H', // Alto nível de correção de erros
            scale: 20, // Aumenta o tamanho e resolução
            margin: 2, // Reduz a margem
            color: {
                dark: '#000000',
                light: '#FFFFFF',
            },
        })

        res.setHeader(
            'Content-Disposition',
            'attachment; filename="qrcode.png"'
        )
        res.setHeader('Content-Type', 'image/png')

        res.send(qrCodeBuffer)
    } catch (error) {
        res.status(500).send('Erro ao gerar o QR Code')
    }
}

export { generateQRCode }
