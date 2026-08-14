<script setup lang="ts">
import HeaderBar from '../components/HeaderBar.vue'
import Logo from '../components/Logo.vue'
import { indexRoute } from '../index'

const values = [
  {
    icon: 'fa-bullseye',
    title: 'Миссия',
    text: 'Помогаем малому и среднему бизнесу запускать онлайн-магазины без сложной разработки — быстро, надёжно и с понятным бюджетом.',
  },
  {
    icon: 'fa-handshake',
    title: 'Честность',
    text: 'Прозрачные цены без скрытых платежей. Рассказываем как есть: что умеем, что не умеем и сколько это стоит.',
  },
  {
    icon: 'fa-lightbulb',
    title: 'Простота',
    text: 'Всё, что можно упростить, — упрощаем. Магазин должен приносить продажи, а не требовать настройки.',
  },
  {
    icon: 'fa-shield-halved',
    title: 'Надёжность',
    text: 'Хостинг, базы данных, CDN и приём платежей входят в платформу. Занимаемся вашим магазином, а не поддержкой серверов.',
  },
]

const stats = [
  { value: '100%', label: 'фокус на клиенте' },
  { value: '24/7', label: 'работаем для вас' },
  { value: '0 ₽', label: 'стартовый тариф' },
  { value: '1', label: 'команда на связи' },
]
</script>

<template>
  <div class="relative min-h-screen bg-gradient-to-br from-black via-gray-800 to-gray-500 text-white">
    <HeaderBar />

    <!-- герой раздела -->
    <section class="relative pt-32 pb-16 px-4 sm:px-6">
      <div class="max-w-4xl mx-auto text-center">
        <p class="inline-block text-xs sm:text-sm uppercase tracking-widest bg-white/15 backdrop-blur rounded-full px-4 py-1.5 mb-6">
          <i class="fa-solid fa-building-columns mr-2"></i>О компании
        </p>
        <h1 class="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          Мы делаем онлайн-магазины простыми
        </h1>
        <p class="text-lg md:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed">
          Shop N1 — это магазин, построенный на платформе Chatium. Мы берём
          проверенную технологию и собираем на ней торговые площадки: быстрый
          старт, встроенный хостинг, базы данных, CDN и приём платежей.
        </p>
      </div>
    </section>

    <!-- ценности -->
    <section class="relative py-16 px-4 sm:px-6">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-extrabold text-center mb-12">Наши принципы</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="v in values"
            :key="v.title"
            class="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6 transition hover:-translate-y-1 hover:bg-white/10">
            <span class="w-12 h-12 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-xl mb-4">
              <i :class="['fa-solid', v.icon]"></i>
            </span>
            <h3 class="text-lg font-bold mb-2">{{ v.title }}</h3>
            <p class="text-sm text-white/70 leading-relaxed">{{ v.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- цифры -->
    <section class="relative py-16 px-4 sm:px-6">
      <div class="max-w-7xl mx-auto bg-black/40 backdrop-blur-sm border border-white/10 rounded-3xl px-8 py-12">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div v-for="s in stats" :key="s.label">
            <p class="text-4xl md:text-5xl font-extrabold text-white mb-2">{{ s.value }}</p>
            <p class="text-sm text-white/60">{{ s.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- призыв к действию -->
    <section class="relative py-16 pb-24 px-4 sm:px-6 text-center">
      <div class="max-w-3xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-extrabold mb-4">Готовы начать?</h2>
        <p class="text-white/80 mb-8">Посмотрите главную страницу — там тарифы и возможности магазина.</p>
        <a
          :href="indexRoute.url()"
          class="inline-flex items-center gap-2 bg-white text-purple-700 font-semibold rounded-full px-8 py-3 shadow-lg hover:bg-purple-50 transition">
          <i class="fa-solid fa-arrow-left"></i>На главную
        </a>
      </div>
    </section>

    <!-- футер -->
    <footer class="relative border-t border-white/10 py-8 px-4 sm:px-6">
      <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <Logo />
        <p class="text-sm text-white/50">© {{ new Date().getFullYear() }} Shop N1 · сделано на платформе Chatium</p>
      </div>
    </footer>
  </div>
</template>
