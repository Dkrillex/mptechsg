<script setup>
import { onMounted, onUnmounted } from 'vue'

// Subtle parallax on the hero background (parity with original main.js)
let hero = null
const onScroll = () => {
  if (!hero) return
  const scrolled = window.scrollY
  if (scrolled < window.innerHeight) {
    hero.style.backgroundPositionY = scrolled * 0.3 + 'px'
  }
}

onMounted(() => {
  hero = document.querySelector('.hero')
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})

const features = [
  { icon: '🎨', title: 'AI Image Generation', text: 'Generate stunning images from text with 300K+ community models — Flux, SDXL, Nano Banana Pro and more, plus LoRA, ControlNet and full sampler control.' },
  { icon: '🎬', title: 'AI Video Studio', text: 'Turn a prompt or first/last frame into cinematic video with Gravitex Ultra, Kling and Vidu — up to 4K, in seconds.' },
  { icon: '✨', title: 'AI Apps', text: 'One-click tools: face swap, background removal, upscaling, line-art coloring, old-photo restoration, style transfer and 12+ more.' },
  { icon: '🤖', title: 'AI Agent', text: 'A creative copilot that writes and refines prompts, recommends models and parameters, and answers your AIGC questions in real time.' },
  { icon: '🎭', title: 'AI Characters', text: 'Chat and roleplay with lifelike AI characters, or publish your own — a growing social layer on top of generation.' },
  { icon: '🎵', title: 'AI Audio', text: 'Compose music, clone voices, synthesize speech and generate sound effects with MusicGen, Voice Clone and TTS models.' },
]

const stats = [
  { number: '50M+', label: 'Creations Generated' },
  { number: '300K+', label: 'AI Models Available' },
  { number: '2M+', label: 'Active Creators' },
  { number: '99.9%', label: 'Uptime SLA' },
]

const steps = [
  { num: '01', title: 'Define', text: 'Describe your vision with natural language — our AI understands context, tone, and intent.' },
  { num: '02', title: 'Generate', text: 'Our multi-model engine produces multiple variations in seconds — pick what fits your brand.' },
  { num: '03', title: 'Refine', text: 'Fine-tune outputs with intuitive editing tools — no technical expertise required.' },
  { num: '04', title: 'Deploy', text: 'Publish directly to your channels or export in any format — at scale, on schedule.' },
]
</script>

<template>
  <!-- HERO -->
  <section class="hero">
    <div class="container">
      <div class="hero-content" v-fade-up>
        <div class="hero-badge">
          <span class="dot"></span>
          Meet Gravitex AI — now in open beta
        </div>
        <h1>
          Create Anything with<br>
          <span class="highlight">Gravitex AI</span><br>
          by MPTECHSG
        </h1>
        <p class="hero-desc">
          Gravitex AI is our all-in-one creative studio — generate images, video, audio,
          characters and more from a single workspace, powered by 300K+ models. No installs. Free to start.
        </p>
        <div class="hero-actions">
          <a href="/app/index.html" class="btn btn-accent">Launch Studio — Free →</a>
          <router-link to="/services" class="btn btn-outline">Explore Features</router-link>
        </div>
      </div>
    </div>
  </section>

  <!-- CLIENTS / TRUST BAR -->
  <section class="section trust-bar">
    <div class="container">
      <p class="trust-bar-title">
        Built for creators and teams across every industry
      </p>
      <div class="trust-bar-logos">
        <span>E-commerce</span>
        <span>Media &amp; Ads</span>
        <span>Gaming</span>
        <span>Education</span>
        <span>Enterprise SaaS</span>
      </div>
    </div>
  </section>

  <!-- FEATURES -->
  <section class="section">
    <div class="container">
      <div class="section-header" v-fade-up>
        <span class="section-label">Inside Gravitex AI</span>
        <h2 class="section-title">One Studio for Every Modality</h2>
        <p class="section-desc">
          Image, video, audio, agents and characters — a single all-in-one studio that takes you from idea to finished creation.
        </p>
      </div>

      <div class="features-grid">
        <div class="feature-card" v-fade-up v-for="feature in features" :key="feature.title">
          <div class="feature-icon">{{ feature.icon }}</div>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.text }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- STATS -->
  <section class="section" style="padding: var(--space-2xl) 0;">
    <div class="container">
      <div class="stats-bar" v-fade-up>
        <div class="stat-item" v-for="stat in stats" :key="stat.label">
          <div class="stat-number" v-count-up>{{ stat.number }}</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      </div>
    </div>
  </section>

  <!-- HOW IT WORKS -->
  <section class="section" style="background: var(--color-bg-soft);">
    <div class="container">
      <div class="section-header" v-fade-up>
        <span class="section-label">How It Works</span>
        <h2 class="section-title">From Prompt to Production</h2>
        <p class="section-desc">
          Our streamlined 4-step process gets you from idea to finished content in minutes, not days.
        </p>
      </div>

      <div class="features-grid-4">
        <div class="feature-card" style="text-align: center;" v-fade-up v-for="step in steps" :key="step.num">
          <div style="font-size: 2rem; font-weight: 800; color: var(--color-accent); opacity: 0.3; margin-bottom: var(--space-sm);">{{ step.num }}</div>
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="section">
    <div class="container">
      <div class="cta-section" v-fade-up>
        <h2>Ready to Transform Your Content Strategy?</h2>
        <p>Join hundreds of forward-thinking companies already using MPTECHSG to scale their creative output.</p>
        <div class="flex-wrap-center-sm">
          <a href="/app/index.html" class="btn btn-primary">Start Creating Free</a>
          <router-link to="/contact" class="btn btn-outline" style="border-color: rgba(255,255,255,0.3); color: white;">Contact Sales</router-link>
        </div>
      </div>
    </div>
  </section>
</template>
