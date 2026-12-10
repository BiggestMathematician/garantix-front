// Pages protégées : même configuration que `collect`, session de démo posée une fois, cache vidé avant chaque page.
// Usage, depuis un dossier où lighthouse-plugin-ecoindex@7.4.2 est installé : node mesurer-connecte.mjs sortie.json http://localhost:4174/garantix-front /coffre /achats/pixel-9
import { writeFileSync } from 'node:fs'
import puppeteer from 'puppeteer'
import { startFlow } from 'lighthouse'
import { getLighthouseConfig, getPuppeteerConfig } from './node_modules/lighthouse-plugin-ecoindex-courses/dist/chunk-FXGQDUEA.js'
import { endEcoindexPageMesure, startEcoindexPageMesure } from './node_modules/lighthouse-plugin-ecoindex-courses/dist/chunk-T3EYAYHD.js'

const categories = ['performance', 'seo', 'accessibility', 'best-practices', 'lighthouse-plugin-ecoindex-core']
const [sortie, base, ...chemins] = process.argv.slice(2)
const navigateur = await puppeteer.launch(await getPuppeteerConfig())
const page = await navigateur.newPage()
const cdp = await page.createCDPSession()
await page.goto(`${base}/`)
await page.evaluate(() => localStorage.setItem('garantix:session', JSON.stringify('camille@garantix.demo')))
const flow = await startFlow(page, getLighthouseConfig(true, 'flow', categories, 'random', 'en'))
for (const chemin of chemins) {
  await cdp.send('Network.clearBrowserCache')
  await flow.navigate(`${base}${chemin}`, getLighthouseConfig(true, chemin, categories, 'random', 'en'))
  await startEcoindexPageMesure(page, cdp)
  await endEcoindexPageMesure(flow)
}
writeFileSync(sortie, JSON.stringify(await flow.createFlowResult()))
await navigateur.close()
