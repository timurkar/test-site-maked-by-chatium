import { updateUser } from '@app/users'
import { requireRealUser } from '@app/auth'

export const updateProfileRoute = app.post('/')
  .body(s => ({
    firstName: s.string().optional(),
    lastName: s.string().optional(),
  }))
  .handle(async (ctx, req) => {
    const user = requireRealUser(ctx)
    const patch: { firstName?: string; lastName?: string } = {}
    if (req.body.firstName !== undefined) patch.firstName = req.body.firstName
    if (req.body.lastName !== undefined) patch.lastName = req.body.lastName
    await updateUser(ctx, user.id, patch)
    return { ok: true }
  })
