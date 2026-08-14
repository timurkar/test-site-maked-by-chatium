<script setup lang="ts">
import HeroBlock from '../components/HeroBlock.vue'
import HeaderBar from '../components/HeaderBar.vue'
import PricingSection from '../components/PricingSection.vue'
import SiteFooter from '../components/SiteFooter.vue'
</script>

<template>
  <div class="relative min-h-screen bg-gradient-to-br from-black via-gray-800 to-gray-500">
    <HeaderBar />
    <HeroBlock />
    <PricingSection />
    <SiteFooter />
  </div>
</template>
