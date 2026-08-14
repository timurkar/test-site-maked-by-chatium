// @shared
import { jsx } from '@app/html-jsx'
import { requireRealUser } from '@app/auth'
import { Styles } from './styles'
import ProfilePage from './pages/ProfilePage.vue'

export const profileRoute = app.get('/', async (ctx) => {
  requireRealUser(ctx)
  return (
    <html>
      <head>
        <title>Профиль</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Styles />
      </head>
      <body><ProfilePage /></body>
    </html>
  )
})
