<script setup lang="ts">
import { ref } from 'vue'
import { updateProfileRoute } from '../api/profile/update'
import { indexRoute } from '../index'

const user = ctx.user
const firstName = ref(user?.firstName ?? '')
const lastName = ref(user?.lastName ?? '')
const saved = ref(false)

async function save() {
  await updateProfileRoute.run(ctx, {
    firstName: firstName.value,
    lastName: lastName.value,
  })
  saved.value = true
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center px-4 py-8">
    <div class="bg-white/90 backdrop-blur rounded-2xl shadow-xl p-10 max-w-md w-full">
      <div class="flex items-center justify-between mb-6">
        <h1 class="text-2xl font-bold text-gray-800">Профиль</h1>
        <a :href="indexRoute.url()" class="text-sm text-purple-600 hover:text-purple-800">
          <i class="fa-solid fa-arrow-left mr-1"></i>На главную
        </a>
      </div>

      <div class="flex items-center gap-4 mb-6">
        <div class="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white text-2xl font-bold">
          {{ (user?.firstName || '?').charAt(0) }}
        </div>
        <div>
          <p class="text-lg font-semibold text-gray-800">{{ user?.displayName || (user?.firstName + ' ' + user?.lastName) || 'Пользователь' }}</p>
          <p class="text-sm text-gray-500">id: {{ user?.id }}</p>
        </div>
      </div>

      <div class="space-y-2 text-sm text-gray-700 mb-6">
        <p><i class="fa-solid fa-envelope w-6 text-gray-400"></i> {{ user?.confirmedEmail || '—' }}</p>
        <p><i class="fa-solid fa-phone w-6 text-gray-400"></i> {{ user?.confirmedPhone || '—' }}</p>
        <p><i class="fa-solid fa-user-tag w-6 text-gray-400"></i> {{ user?.accountRole || '—' }}</p>
      </div>

      <form class="space-y-4 mb-4" @submit.prevent="save">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1" for="firstName">Имя</label>
          <input id="firstName" v-model="firstName" type="text"
            class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1" for="lastName">Фамилия</label>
          <input id="lastName" v-model="lastName" type="text"
            class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500" />
        </div>
        <button type="submit"
          class="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg py-2 transition">
          Сохранить
        </button>
        <p v-if="saved" class="text-green-600 text-sm text-center">
          <i class="fa-solid fa-circle-check mr-1"></i>Сохранено
        </p>
      </form>

      <form method="post" action="/s/auth/sign-out" class="border-t border-gray-200 pt-4">
        <button type="submit"
          class="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg py-2 transition">
          <i class="fa-solid fa-right-from-bracket mr-1"></i>Выйти
        </button>
      </form>
    </div>
  </div>
</template>
