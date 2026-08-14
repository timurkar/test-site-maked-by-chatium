<script setup lang="ts">
import Logo from './Logo.vue'
import { aboutRoute } from '../about'
import { indexRoute } from '../index'
import { contactsRoute } from '../contacts'
</script>

<template>
  <footer class="relative border-t border-white/10 py-10 px-4 sm:px-6">
    <div class="max-w-7xl mx-auto">
      <div class="flex flex-col sm:flex-row items-center justify-between gap-6">
        <Logo />

        <nav class="flex items-center gap-6">
          <a
            :href="indexRoute.url()"
            class="inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white transition">
            <i class="fa-solid fa-house"></i>Главная
          </a>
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

      <div class="mt-8 pt-6 border-t border-white/10 text-center sm:text-left">
        <p class="text-sm text-white/50">© {{ new Date().getFullYear() }} Shop N13 · сделано на платформе Chatium</p>
      </div>
    </div>
  </footer>
</template>