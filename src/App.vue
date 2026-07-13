<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TheNavbar from '@/components/TheNavbar.vue'
import TheFooter from '@/components/TheFooter.vue'

const route = useRoute()
const isStudio = computed(() => route.meta?.embed === true)
</script>

<template>
  <TheNavbar v-if="!isStudio" />
  <main :class="{ 'studio-main': isStudio }">
    <router-view v-slot="{ Component }">
      <component :is="Component" />
    </router-view>
  </main>
  <TheFooter v-if="!isStudio" />
</template>

<style scoped>
.studio-main {
  margin: 0;
  padding: 0;
  min-height: 100vh;
}
</style>
