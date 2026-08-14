import ContactMessages from '../../tables/contact_messages.table'

export const contactUpdateRoute = app.post('/')
  .query(s => ({ id: s.string() }))
  .body(s => ({
    status: s.string(),
  }))
  .handle(async (ctx, req) => {
    await ContactMessages.update(ctx, {
      id: req.query.id,
      status: req.body.status,
    })
    return { success: true }
  })
