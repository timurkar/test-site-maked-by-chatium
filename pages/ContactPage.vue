<script setup lang="ts">
import { ref } from 'vue'
import HeaderBar from '../components/HeaderBar.vue'
import SiteFooter from '../components/SiteFooter.vue'
import { contactCreateRoute } from '../api/contact/create'
import { contactAdminRoute } from '../contact-admin'
import { indexRoute } from '../index'

const user = ctx.user
const fullName = user
  ? user.displayName || [user.firstName, user.lastName].filter(Boolean).join(' ').trim()
  : ''

const form = ref({
  name: fullName || '',
  contact: user?.confirmedEmail || user?.confirmedPhone || '',
  message: '',
})
const sending = ref(false)
const sent = ref(false)
const error = ref('')

async function submit() {
  if (!form.value.name.trim() || !form.value.contact.trim() || !form.value.message.trim()) return
  sending.value = true
  error.value = ''
  try {
    await contactCreateRoute.run(ctx, {
      name: form.value.name.trim(),
      contact: form.value.contact.trim(),
      message: form.value.message.trim(),
    })
    sent.value = true
  } catch (e) {
    error.value = 'Не получилось отправить сообщение. Попробуйте ещё раз.'
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="relative min-h-screen bg-gradient-to-br from-black via-gray-800 to-gray-500 text-white">
    <HeaderBar />

    <!-- герой раздела -->
    <section class="relative pt-32 pb-12 px-4 sm:px-6">
      <div class="max-w-4xl mx-auto text-center">
        <p class="inline-block text-xs sm:text-sm uppercase tracking-widest bg-white/15 backdrop-blur rounded-full px-4 py-1.5 mb-6">
          <i class="fa-solid fa-envelope mr-2"></i>Контакты
        </p>
        <h1 class="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          Напишите нам
        </h1>
        <p class="text-lg md:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed">
          Расскажите о своей задаче — ответим в течение рабочего дня и подскажем,
          как быстрее запустить магазин на платформе Chatium.
        </p>
      </div>
    </section>

    <!-- форма обращения -->
    <section class="relative pb-16 px-4 sm:px-6">
      <div class="max-w-2xl mx-auto">
        <div v-if="sent" class="rounded-3xl bg-white shadow-2xl p-10 text-center">
          <span class="w-16 h-16 rounded-full bg-green-100 border-2 border-green-500 flex items-center justify-center text-3xl mx-auto mb-5">
            <i class="fa-solid fa-circle-check text-green-600"></i>
          </span>
          <h2 class="text-2xl font-extrabold text-gray-900 mb-3">Сообщение отправлено!</h2>
          <p class="text-gray-500 mb-8">Мы получили ваше обращение и скоро свяжемся с вами.</p>
          <a
            :href="indexRoute.url()"
            class="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-full px-8 py-3 shadow-lg hover:opacity-90 transition">
            <i class="fa-solid fa-house"></i>На главную
          </a>
        </div>

        <form v-else class="rounded-3xl bg-white shadow-2xl p-8 sm:p-10" @submit.prevent="submit">
          <div class="space-y-5">
            <div>
              <label for="contact-name" class="block text-sm font-semibold text-gray-700 mb-2">Ваше имя *</label>
              <input
                id="contact-name"
                v-model.trim="form.name"
                type="text"
                required
                placeholder="Иван Петров"
                class="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200" />
            </div>
            <div>
              <label for="contact-value" class="block text-sm font-semibold text-gray-700 mb-2">Email или телефон *</label>
              <input
                id="contact-value"
                v-model.trim="form.contact"
                type="text"
                required
                placeholder="ivan@example.ru или +7 900 000-00-00"
                class="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200" />
            </div>
            <div>
              <label for="contact-message" class="block text-sm font-semibold text-gray-700 mb-2">Сообщение *</label>
              <textarea
                id="contact-message"
                v-model.trim="form.message"
                rows="5"
                required
                placeholder="Чем можем помочь? Опишите задачу…"
                class="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 resize-y"></textarea>
            </div>

            <p v-if="error" class="text-sm text-red-600">
              <i class="fa-solid fa-triangle-exclamation mr-1"></i>{{ error }}
            </p>

            <button
              type="submit"
              :disabled="sending"
              class="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold rounded-full px-8 py-3.5 shadow-lg shadow-purple-500/30 hover:opacity-90 hover:shadow-purple-500/50 transition disabled:opacity-60">
              <span v-if="!sending"><i class="fa-solid fa-paper-plane"></i>Отправить</span>
              <span v-else><i class="fa-solid fa-circle-notch fa-spin"></i>Отправляем…</span>
            </button>
          </div>
        </form>

        <!-- контакты -->
        <div class="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div class="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6">
            <span class="w-11 h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-lg mx-auto mb-3">
              <i class="fa-solid fa-envelope"></i>
            </span>
            <p class="text-sm font-semibold mb-1">Email</p>
            <p class="text-sm text-white/60">hello@shop-n1.example</p>
          </div>
          <div class="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6">
            <span class="w-11 h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-lg mx-auto mb-3">
              <i class="fa-solid fa-phone"></i>
            </span>
            <p class="text-sm font-semibold mb-1">Телефон</p>
            <p class="text-sm text-white/60">+7 900 000-00-00</p>
          </div>
          <div class="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6">
            <span class="w-11 h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-lg mx-auto mb-3">
              <i class="fa-solid fa-clock"></i>
            </span>
            <p class="text-sm font-semibold mb-1">Время работы</p>
            <p class="text-sm text-white/60">Пн–Пт, 10:00–19:00</p>
          </div>
        </div>

        <!-- ссылка на админку — только для администратора -->
        <a
          v-if="user?.is('Admin')"
          :href="contactAdminRoute.url()"
          class="mt-8 inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/25 text-white/90 text-sm font-semibold rounded-full px-5 py-2.5 hover:bg-white/20 hover:text-white transition">
          <i class="fa-solid fa-lock"></i>Панель управления обращениями
        </a>
      </div>
    </section>

    <SiteFooter />
  </div>
</template>
