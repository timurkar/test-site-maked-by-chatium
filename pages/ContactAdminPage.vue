<script setup lang="ts">
import { ref } from 'vue'
import { contactUpdateRoute } from '../api/contact/update'
import { contactDeleteRoute } from '../api/contact/delete'
import { contactAdminRoute } from '../contact-admin'

const props = defineProps<{
  messages: any[]
  indexUrl: string
}>()

const busy = ref<string | null>(null)

function formatDate(ts: number) {
  try {
    return new Date(ts).toLocaleString('ru-RU', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return ''
  }
}

async function toggleStatus(m: any) {
  busy.value = m.id
  try {
    await contactUpdateRoute.query({ id: m.id }).run(ctx, {
      status: m.status === 'new' ? 'done' : 'new',
    })
  } finally {
    busy.value = null
  }
  location.href = contactAdminRoute.url()
}

async function removeMessage(m: any) {
  if (!window.confirm(`Удалить обращение от «${m.name}»?`)) return
  busy.value = m.id
  try {
    await contactDeleteRoute.query({ id: m.id }).run(ctx, {})
  } finally {
    busy.value = null
  }
  location.href = contactAdminRoute.url()
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-black via-gray-800 to-gray-500 text-white">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <div class="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <p class="inline-block text-xs sm:text-sm uppercase tracking-widest bg-white/15 backdrop-blur rounded-full px-4 py-1.5 mb-3">
            <i class="fa-solid fa-lock mr-2"></i>Панель управления
          </p>
          <h1 class="text-3xl md:text-4xl font-extrabold">Обращения с формы «Контакты»</h1>
        </div>
        <a
          :href="indexUrl"
          class="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/25 text-white text-sm font-semibold rounded-full px-5 py-2.5 hover:bg-white/20 transition">
          <i class="fa-solid fa-house"></i>На сайт
        </a>
      </div>

      <div class="flex flex-col gap-4">
        <div
          v-for="m in messages"
          :key="m.id"
          class="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-5">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-2 mb-1.5">
                <span class="font-bold">{{ m.name }}</span>
                <span
                  class="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                  :class="m.status === 'new' ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40' : 'bg-green-500/20 text-green-300 border border-green-400/40'">
                  {{ m.status === 'new' ? 'новая' : 'обработана' }}
                </span>
              </div>
              <a :href="'mailto:' + m.contact" class="text-sm text-white/70 hover:text-white transition">
                <i class="fa-solid fa-at mr-1.5"></i>{{ m.contact }}
              </a>
              <p class="text-sm text-white/85 mt-2 whitespace-pre-wrap">{{ m.message }}</p>
              <p class="text-xs text-white/40 mt-2">{{ formatDate(m.createdAt) }}</p>
            </div>
            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
              <button
                type="button"
                :disabled="busy === m.id"
                class="rounded-full border border-white/20 text-sm font-semibold px-4 py-2 hover:bg-white/10 transition disabled:opacity-60"
                @click="toggleStatus(m)">
                <i :class="m.status === 'new' ? 'fa-solid fa-check' : 'fa-solid fa-rotate-left'" class="mr-1.5"></i>
                {{ m.status === 'new' ? 'Обработана' : 'Вернуть в новые' }}
              </button>
              <button
                type="button"
                :disabled="busy === m.id"
                class="rounded-full border border-red-400/40 text-red-300 text-sm font-semibold px-4 py-2 hover:bg-red-500/10 transition disabled:opacity-60"
                @click="removeMessage(m)">
                <i class="fa-solid fa-trash mr-1.5"></i>Удалить
              </button>
            </div>
          </div>
        </div>

        <div
          v-if="!messages.length"
          class="rounded-2xl border border-dashed border-white/15 p-10 text-center text-white/50">
          <i class="fa-solid fa-inbox text-3xl mb-3"></i>
          <p>Обращений пока нет. Они появятся здесь, как только посетители отправят форму на странице «Контакты».</p>
        </div>
      </div>
    </div>
  </div>
</template>
