import puppeteer from 'puppeteer'
import { writeFileSync } from 'fs'
import { uploadFile } from '../../utils/uploadFile'

async function htmlToImage(req, res) {
    const { html } = req.body

    try {
        var newHtml = `
     <!DOCTYPE html>
<html lang="pt">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Table Centralizada</title>
<style>
 /* Estilo geral para o corpo da página */
 body {
     display: flex;
     justify-content: center; /* Centraliza horizontalmente */
     align-items: center;     /* Centraliza verticalmente */
     height: 100vh;           /* Faz o body ocupar toda a altura da janela */
     margin: 0;               /* Remove margens padrão */
     padding: 24px;
     background-color: #ffffff;
 }
</style>
</head>
<body>
${html}
</body>
</html>
     `

        const browser = await puppeteer.launch()

        const page = await browser.newPage()
        await page.setContent(newHtml)
        await page.setViewport({ width: 450, height: 150 })

        const imageBuffer = await page.screenshot({ type: 'png' })

        await browser.close()

        const imagePath = `${Date.now()}.png`
        writeFileSync(imagePath, imageBuffer)

        const { name, url, type } = await uploadFile(imagePath)

        if (!url) {
            return res
                .status(400)
                .send({ error: true, message: 'Error uploading image' })
        }

        return res.status(200).send({ error: false, name, url, type })
    } catch (error) {
        console.log(error)
        return res.status(500).send({
            error: true,
            message: 'Error generating image',
            errors: error,
        })
    }
}

export { htmlToImage }
