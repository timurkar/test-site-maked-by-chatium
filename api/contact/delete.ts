import ContactMessages from '../../tables/contact_messages.table'

export const contactDeleteRoute = app.post('/')
  .query(s => ({ id: s.string() }))
  .handle(async (ctx, req) => {
    await ContactMessages.delete(ctx, req.query.id)
    return { success: true }
  })
