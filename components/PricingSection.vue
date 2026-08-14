<script setup lang="ts">
// Тарифы и фичи — актуальные данные с chatium.ru/pricing
// (цены: shared/tariffPricing.ts; фичи: api/features/list)
const tariffs = [
  {
    name: 'Базовый',
    tagline: 'Старт без вложений',
    price: 0,
    features: [
      { name: 'Агент Ботан 2.0', value: 'за токены' },
      { name: 'Диалоговые агенты', value: '1 ₽/сообщение' },
      { name: 'Хостинг, БД, CDN, платежи', value: 'включены' },
      { name: 'Поддержка', value: 'Базовая' },
      { name: 'Подключение доменов', value: '1 домен' },
    ],
  },
  {
    name: 'Старт',
    tagline: 'Первый рабочий проект',
    price: 10000,
    features: [
      { name: 'Агент Ботан 2.0', value: 'без токенов и лимитов' },
      { name: 'Диалоговые агенты', value: '90 коп/сообщение' },
      { name: 'Хостинг, БД, CDN, платежи', value: 'включены' },
      { name: 'Поддержка', value: 'Средняя' },
      { name: 'Подключение доменов', value: 'доступно' },
    ],
  },
  {
    name: 'Про',
    tagline: 'Для растущего бизнеса',
    price: 15000,
    features: [
      { name: 'Агент Ботан 2.0', value: 'без токенов и лимитов' },
      { name: 'Диалоговые агенты', value: '50 коп/сообщение' },
      { name: 'Хостинг, БД, CDN, платежи', value: 'включены' },
      { name: 'Поддержка', value: 'Средняя' },
      { name: 'Подключение доменов', value: 'неограниченно' },
    ],
  },
  {
    name: 'Макс',
    tagline: 'Максимум возможностей и агентов',
    price: 35000,
    highlight: true,
    features: [
      { name: 'Агент Ботан 2.0 + Верховный Ботан', value: 'без лимитов' },
      { name: 'Диалоговые агенты', value: '25 коп/сообщение' },
      { name: 'Хостинг, БД, CDN, платежи', value: 'включены' },
      { name: 'Поддержка', value: 'Приоритет' },
      { name: 'Подключение доменов', value: 'доступно' },
    ],
  },
]

function formatPrice(p: number): string {
  return p.toLocaleString('ru-RU')
}
</script>

<template>
  <section class="relative bg-black/40 backdrop-blur-sm border-t border-white/10 py-20 px-4 sm:px-6">
    <div class="max-w-7xl mx-auto">
      <h2 class="text-3xl md:text-5xl font-extrabold text-white text-center mb-3">Тарифы</h2>
      <p class="text-white/60 text-center mb-12">
        Актуальные цены: <a href="https://chatium.ru/pricing" target="_blank" rel="noopener" class="text-white underline hover:text-white/80">chatium.ru/pricing</a>
      </p>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="t in tariffs"
          :key="t.name"
          :class="[
            'relative flex flex-col rounded-2xl border p-6 backdrop-blur transition hover:-translate-y-1',
            t.highlight
              ? 'bg-white/10 border-amber-300/60 ring-2 ring-amber-300 shadow-2xl shadow-amber-500/10'
              : 'bg-white/5 border-white/10',
          ]">
          <span
            v-if="t.highlight"
            class="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-black text-xs font-bold uppercase tracking-wider rounded-full px-3 py-1">
            Хит
          </span>

          <h3 class="text-xl font-bold text-white mb-1">{{ t.name }}</h3>
          <p class="text-sm text-white/60 mb-5">{{ t.tagline }}</p>

          <p class="mb-6">
            <span class="text-4xl font-extrabold text-white">{{ t.price === 0 ? 'Бесплатно' : formatPrice(t.price) + ' ₽' }}</span>
            <span v-if="t.price > 0" class="text-white/50 text-sm">/мес</span>
          </p>

          <ul class="space-y-2.5 mb-8 flex-1">
            <li v-for="f in t.features" :key="f.name" class="flex items-start gap-2 text-sm text-white/75">
              <i class="fa-solid fa-circle-check mt-0.5 text-white/50"></i>
              <span><b class="text-white/90">{{ f.name }}</b>: {{ f.value }}</span>
            </li>
          </ul>

          <a
            href="https://chatium.ru/pricing"
            target="_blank"
            rel="noopener"
            :class="[
              'inline-flex items-center justify-center gap-2 font-semibold rounded-full px-5 py-2.5 transition text-center',
              t.highlight
                ? 'bg-amber-400 text-black hover:bg-amber-300'
                : 'bg-white/10 border border-white/20 text-white hover:bg-white/20',
            ]">
            Подробнее<i class="fa-solid fa-arrow-up-right-from-square text-xs"></i>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
