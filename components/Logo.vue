<script setup lang="ts">
import { indexRoute } from '../index'
</script>

<template>
  <a :href="indexRoute.url()" class="inline-flex items-center gap-2.5">
    <span
      class="w-10 h-10 rounded-xl bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center text-white shadow-lg">
      <i class="fa-solid fa-cube text-lg"></i>
    </span>
    <span class="text-white font-extrabold text-xl tracking-tight">Shop&nbsp;N1</span>
  </a>
</template>
