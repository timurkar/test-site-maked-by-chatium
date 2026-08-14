// @shared
import { jsx } from '@app/html-jsx'
import { Styles } from './styles'
import ContactPage from './pages/ContactPage.vue'

export const contactsRoute = app.get('/', async (ctx) => (
  <html>
    <head>
      <title>Контакты — Shop N1</title>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <Styles />
    </head>
    <body><ContactPage /></body>
  </html>
))
