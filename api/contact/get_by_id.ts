import ContactMessages from '../../tables/contact_messages.table'

export const contactGetByIdRoute = app.get('/')
  .query(s => ({ id: s.string() }))
  .handle(async (ctx, req) => {
    const row = await ContactMessages.findById(ctx, req.query.id)
    if (!row) return null
    return {
      id: row.id,
      name: row.name ?? '',
      contact: row.contact ?? '',
      message: row.message ?? '',
      status: row.status ?? 'new',
      createdAt: new Date(row.createdAt).getTime(),
    }
  })
