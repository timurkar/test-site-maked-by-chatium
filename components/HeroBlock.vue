<script setup lang="ts">
import HeroSlides from './HeroSlides.vue'
import { profileRoute } from '../profile'

const eyebrow = 'Chatium · Локальная разработка'
const user = ctx.user
</script>

<template>
  <section class="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
    <!-- декоративные размытые круги -->
    <div class="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute -bottom-32 -right-24 w-[28rem] h-[28rem] bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute top-1/3 right-1/4 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

    <div class="relative w-full max-w-4xl mx-auto text-center text-white py-24">
      <p class="inline-block text-xs sm:text-sm uppercase tracking-widest bg-white/15 backdrop-blur rounded-full px-4 py-1.5 mb-8">
        <i class="fa-solid fa-wand-magic-sparkles mr-2"></i>{{ eyebrow }}
      </p>

      <HeroSlides />

      <div class="mt-10">
        <template v-if="user">
          <p class="mb-5 text-white/90">
            Вы вошли как
            <b class="text-white">{{ user.displayName || (user.firstName + ' ' + user.lastName).trim() || user.id }}</b>
          </p>
          <div class="flex flex-wrap gap-3 justify-center">
            <a :href="profileRoute.url()"
              class="inline-flex items-center gap-2 bg-white text-purple-700 font-semibold rounded-full px-7 py-3 shadow-lg hover:bg-purple-50 transition">
              <i class="fa-solid fa-user"></i>Профиль
            </a>
            <form method="post" action="/s/auth/sign-out">
              <button type="submit"
                class="inline-flex items-center gap-2 bg-white/15 backdrop-blur border border-white/30 text-white font-semibold rounded-full px-7 py-3 hover:bg-white/25 transition">
                <i class="fa-solid fa-right-from-bracket"></i>Выйти
              </button>
            </form>
          </div>
        </template>
        <template v-else>
          <div class="flex flex-wrap gap-3 justify-center">
            <a href="/s/auth/signin?back=/profile"
              class="inline-flex items-center gap-2 bg-white text-purple-700 font-semibold rounded-full px-8 py-3 shadow-lg hover:bg-purple-50 transition">
              <i class="fa-solid fa-right-to-bracket"></i>Войти
            </a>
            <a href="/s/auth/signin?back=/profile"
              class="inline-flex items-center gap-2 bg-white/15 backdrop-blur border border-white/30 text-white font-semibold rounded-full px-7 py-3 hover:bg-white/25 transition">
              Создать аккаунт
            </a>
          </div>
          <p class="mt-5 text-sm text-white/70">Вход по логину: email или телефон и пароль</p>
        </template>
      </div>
    </div>
  </section>
</template>
