import { prerenderToNodeStream } from 'react-dom/static'
import { ServerStyleSheet } from 'styled-components'
import i18n from './i18n/index.js'
import App from './App.jsx'

async function streamToString(stream) {
  let html = ''
  for await (const chunk of stream) html += chunk
  return html
}

/**
 * Build paytida bosh sahifani statik HTML'ga aylantiradi, shunda crawlerlar
 * (Yandex, Bing, AI botlar, ijtimoiy tarmoqlar) JS ishlatmasdan ham kontentni
 * ko'radi. Ingliz tili — default (fallbackLng), uz versiya JS orqali ishlaydi.
 */
export async function render() {
  await i18n.changeLanguage('en')
  const sheet = new ServerStyleSheet()
  try {
    const { prelude } = await prerenderToNodeStream(sheet.collectStyles(<App />))
    const html = await streamToString(prelude)
    return { html, styles: sheet.getStyleTags() }
  } finally {
    sheet.seal()
  }
}
