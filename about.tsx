// @shared
import { jsx } from '@app/html-jsx'
import { Styles } from './styles'
import AboutPage from './pages/AboutPage.vue'

export const aboutRoute = app.get('/', async (ctx) => (
  <html>
    <head>
      <title>О компании — Shop N13</title>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <Styles />
    </head>
    <body><AboutPage /></body>
  </html>
))