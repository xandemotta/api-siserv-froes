import axios from 'axios'
import 'dotenv/config'

const baseURL = 'https://api.github.com/repos/mmsoftwares'

export const githubClient = axios.create({
  baseURL,
  headers: {
    Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    'X-GitHub-Api-Version': '2022-11-28',
    Accept: 'application/vnd.github.v3+json',
  },
})
