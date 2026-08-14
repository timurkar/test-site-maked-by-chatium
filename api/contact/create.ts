import ContactMessages from '../../tables/contact_messages.table'

export const contactCreateRoute = app.post('/')
  .body(s => ({
    name: s.string(),
    contact: s.string(),
    message: s.string(),
  }))
  .handle(async (ctx, req) => {
    const row = await ContactMessages.create(ctx, {
      name: req.body.name,
      contact: req.body.contact,
      message: req.body.message,
      status: 'new',
    })
    return { success: true, id: row.id }
  })
