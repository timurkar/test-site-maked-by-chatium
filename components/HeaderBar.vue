<script setup lang="ts">
import Logo from './Logo.vue'
import { aboutRoute } from '../about'
import { contactsRoute } from '../contacts'
</script>

<template>
  <header class="absolute top-0 left-0 right-0 z-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between">
      <Logo />
      <nav class="flex items-center gap-6">
        <a
          :href="aboutRoute.url()"
          class="inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white transition">
          <i class="fa-solid fa-building-columns"></i>О компании
        </a>
        <a
          :href="contactsRoute.url()"
          class="inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white transition">
          <i class="fa-solid fa-envelope"></i>Контакты
        </a>
      </nav>
    </div>
  </header>
</template>
