// @shared
import { jsx } from '@app/html-jsx'
import { Styles } from './styles'
import { requireAccountRole } from '@app/auth'
import ContactAdminPage from './pages/ContactAdminPage.vue'
import { contactListRoute } from './api/contact/list'
import { indexRoute } from './index'

export const contactAdminRoute = app.get('/', async (ctx) => {
  requireAccountRole(ctx, 'Admin')
  const messages = await contactListRoute.run(ctx)
  return (
    <html>
      <head>
        <title>Обращения — админка Shop N13</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Styles />
      </head>
      <body><ContactAdminPage messages={messages} indexUrl={indexRoute.url()} /></body>
    </html>
  )
})