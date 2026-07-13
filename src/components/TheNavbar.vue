<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)
const menuOpen = ref(false)

const onScroll = () => {
  scrolled.value = window.scrollY > 20
}

const closeMenu = () => {
  menuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <nav class="navbar" :class="{ scrolled }">
    <div class="container">
      <router-link to="/" class="nav-logo" @click="closeMenu">
        <span class="logo-icon">M</span>
        MPTECH
      </router-link>
      <div class="nav-links" :class="{ open: menuOpen }">
        <router-link to="/" @click="closeMenu">Home</router-link>
        <router-link to="/about" @click="closeMenu">About</router-link>
        <router-link to="/services" @click="closeMenu">Services</router-link>
        <router-link to="/contact" @click="closeMenu">Contact</router-link>
        <router-link to="/app" class="nav-cta" @click="closeMenu">Get Started</router-link>
      </div>
      <button
        class="nav-toggle"
        :class="{ active: menuOpen }"
        aria-label="Toggle navigation"
        @click="menuOpen = !menuOpen"
      >
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>
</template>
