import { Heap } from '@app/heap'

export const ContactMessagesTable = Heap.Table(
  't_contact_messages_SN1K',
  {
    name: Heap.Optional(
      Heap.String({
        customMeta: { title: 'Имя' },
        searchable: { langs: ['ru', 'en'], embeddings: true },
      }),
    ),
    contact: Heap.Optional(
      Heap.String({
        customMeta: { title: 'Контакт (email или телефон)' },
        searchable: { langs: ['ru', 'en'], embeddings: true },
      }),
    ),
    message: Heap.Optional(
      Heap.String({
        customMeta: { title: 'Сообщение' },
        searchable: { langs: ['ru', 'en'], embeddings: true },
      }),
    ),
    status: Heap.Optional(
      Heap.Enum(
        { enumKey1: 'new', enumKey2: 'done' },
        { customMeta: { title: 'Статус', description: 'Статус обращения' } },
      ),
    ),
  },
  {
    customMeta: {
      title: 'Обращения «Shop N13»',
      description: 'Обращения с формы «Контакты»',
    },
  },
)

export default ContactMessagesTable

export type ContactMessagesTableRow = typeof ContactMessagesTable.T
export type ContactMessagesTableRowJson = typeof ContactMessagesTable.JsonT