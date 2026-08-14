// @shared
import { jsx } from '@app/html-jsx'
import { Styles } from './styles'
import HomePage from './pages/HomePage.vue'

export const indexRoute = app.get('/', async (ctx) => (
  <html>
    <head>
      <title>ВЕТКА feature-slider</title>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <Styles />
    </head>
    <body><HomePage /></body>
  </html>
))
