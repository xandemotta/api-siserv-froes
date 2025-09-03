async function jsonToHtml(req, res) {
    const { titulo, json } = req.body

    try {
        const titleHTML = title(titulo)
        const jsonHTML = jsonFields(json)
        const footerHTML = footer()
        const styleCSS = style()

        // Template base do HTML
        var html = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>${titulo}</title>
                <style>${styleCSS}</style>
            </head>
            <body>
                <div class="container">
                    ${titleHTML}
                    ${jsonHTML}
                </div>
                ${footerHTML}
            </body>
            </html>
        `

        res.status(200).send(html)
    } catch (error) {
        console.error('Erro ao gerar HTML:', error)
        res.status(500).json({ error: true, message: 'Falha ao gerar HTML.' })
    }
}

function title(titulo) {
    let html = ''

    html += ` <div class="header"> `
    html += ` <h1>${titulo}</h1> `
    html += ` </div> `
    return html
}

function footer() {
    let html = ''
    html += ` <footer class="container"> `
    html += ` <div style="padding: 20px; text-align: center; background-color: #f1f1f1; border-top: 1px solid #dddddd; box-sizing: border-box;"> `
    html += ` <p style="margin: 0; font-size: 14px; color: #666666;">Desenvolvido por <a href="https://www.mmsoftwares.com.br" style="color: #007BFF; text-decoration: none;" target="_blank">MM Softwares</a></p> `
    html += ` </div> `
    html += ` </footer> `
    return html
}

function style() {
    let css = ''
    css += ` body { `
    css += ` font-family: Arial, sans-serif; `
    css += ` margin: 0; `
    css += ` padding: 0; `
    css += ` background-color: #f8f8f8; `
    css += ` } `
    css += ` .container { `
    css += ` max-width: 600px; `
    css += ` margin: auto; `
    css += ` background-color: #ffffff; `
    css += ` border: 1px solid #dddddd; `
    css += ` border-radius: 8px; `
    css += ` overflow: hidden; `
    css += ` } `
    css += ` .header { `
    css += ` background-color: #008000; `
    css += ` color: #ffffff; `
    css += ` padding: 20px; `
    css += ` text-align: center; `
    css += ` } `
    css += ` .content { `
    css += ` padding: 20px; `
    css += ` color: #333333; `
    css += ` font-size: 16px; `
    css += ` line-height: 1.6; `
    css += ` } `
    css += ` .content div { `
    css += ` margin-bottom: 10px; `
    css += ` } `
    css += ` strong { `
    css += ` font-size: 14px; `
    css += ` color: #333333; `
    css += ` } `
    css += ` span { `
    css += ` font-size: 14px; `
    css += ` color: #555555; `
    css += ` } `
    return css
}

function jsonFields(json) {
    let html = ''

    json.forEach((element, index) => {
        if (index % 8 === 0) {
            if (index !== 0) {
                html += '</div>'
                html += '</div>'
            }
            html += '<div class="content">'
        }

        if (index % 4 === 0) {
            if (index % 8 !== 0) {
                html += '</div>'
            }
            html +=
                '<div style="width: 50%; float: left; box-sizing: border-box; padding-right: 10px; border-top: 1px solid #dddddd;">'
        }

        html += `<div style="margin-bottom: 10px;">`
        html += `<strong>${element.chave}</strong>: <span>${element.valor}</span>`
        html += `</div>`
    })

    html += '</div>'
    html += '</div>'

    return html
}

export { jsonToHtml }
