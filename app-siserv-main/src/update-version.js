import 'dotenv/config'
import fs from 'fs'

async function getLatestRelease() {
  try {
    const response = await fetch(
      'https://api.github.com/repos/mmsoftwares/app-siserv/releases/latest',
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
          Accept: 'application/vnd.github.v3+json',
          'Content-Type': 'application/json',
        },
      }
    )
    const data = await response.json()
    return data.tag_name.replace('siserv-mobile-v', '') // Ex: "1.2.4"
  } catch (error) {
    console.error('Erro ao buscar release:', error)
    return null
  }
}

async function updateAppJson() {
  const latestVersion = await getLatestRelease()
  if (!latestVersion) return

  const appJsonPath = './app.json' // Se usar app.config.js, modifique isso
  const appJson = JSON.parse(fs.readFileSync(appJsonPath, 'utf8'))

  appJson.expo.version = latestVersion
  appJson.expo.android.versionCode += 1 // Incrementa o versionCode para Android

  fs.writeFileSync(appJsonPath, JSON.stringify(appJson, null, 2))
  console.log(`✅ app.json atualizado para versão ${latestVersion}`)
}

updateAppJson()
