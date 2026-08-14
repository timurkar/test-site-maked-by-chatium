import ContactMessages from '../../tables/contact_messages.table'

export const contactListRoute = app.get('/', async (ctx) => {
  const rows = await ContactMessages.findAll(ctx, { order: [{ createdAt: 'desc' }] })
  return rows.map((r) => ({
    id: r.id,
    name: r.name ?? '',
    contact: r.contact ?? '',
    message: r.message ?? '',
    status: r.status ?? 'new',
    createdAt: new Date(r.createdAt).getTime(),
  }))
})
