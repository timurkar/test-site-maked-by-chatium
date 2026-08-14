<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const slides = [
  {
    icon: 'fa-wand-magic-sparkles',
    title: 'Градиентная страница',
    subtitle: 'Простая страница на градиентном фоне с hero-блоком и слайдером',
  },
  {
    icon: 'fa-cube',
    title: 'Shop N1',
    subtitle: 'Ваш будущий магазин на платформе Chatium',
  },
  {
    icon: 'fa-rocket',
    title: 'Быстрый старт',
    subtitle: 'Каждый файл собирается и проверяется локально до публикации',
  },
  {
    icon: 'fa-palette',
    title: 'Свой стиль',
    subtitle: 'Tailwind и FontAwesome из статики платформы, без внешних CDN',
  },
  {
    icon: 'fa-shield-halved',
    title: 'Безопасный вход',
    subtitle: 'Вход по логину через штатную страницу Chatium',
  },
]

const current = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

function goTo(i: number) {
  current.value = (i + slides.length) % slides.length
}

function next() {
  goTo(current.value + 1)
}

function startTimer() {
  stopTimer()
  timer = setInterval(next, 4500)
}

function stopTimer() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

onMounted(startTimer)
onBeforeUnmount(stopTimer)
</script>

<template>
  <div class="relative" @mouseenter="stopTimer" @mouseleave="startTimer">
    <div class="overflow-hidden">
      <div
        class="flex transition-transform duration-700 ease-in-out"
        :style="{ transform: `translateX(-${current * 100}%)` }">
        <div v-for="(slide, i) in slides" :key="i" class="w-full flex-shrink-0 px-2">
          <div class="py-8">
            <i :class="['fa-solid', slide.icon, 'text-5xl md:text-7xl text-white/90 mb-6 drop-shadow-lg']"></i>
            <h2 class="text-4xl md:text-7xl font-extrabold leading-tight mb-5 drop-shadow-lg">{{ slide.title }}</h2>
            <p class="text-base md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">{{ slide.subtitle }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- точки-индикаторы -->
    <div class="mt-6 flex justify-center gap-2">
      <button
        v-for="(slide, i) in slides"
        :key="'dot-' + i"
        type="button"
        @click="goTo(i)"
        :aria-label="'Слайд ' + (i + 1)"
        :class="[
          'h-2.5 rounded-full transition-all duration-300',
          i === current ? 'w-8 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/70',
        ]"></button>
    </div>
  </div>
</template>
