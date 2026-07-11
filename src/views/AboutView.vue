<script setup>
const values = [
  { icon: '🔬', title: 'Research First', text: 'We stay on the bleeding edge of AI research, continuously integrating the latest breakthroughs into our platform.' },
  { icon: '🛡️', title: 'Responsible AI', text: 'Every model we deploy is tested for bias, safety, and compliance. We believe AIGC must be ethical by design.' },
  { icon: '🤝', title: 'Human-Centric', text: 'AI should amplify human creativity, not replace it. Our tools are designed to collaborate, not dictate.' },
  { icon: '🌏', title: 'Global, Local', text: 'Based in Singapore, we understand the nuances of Asian and global markets — our models reflect this diversity.' },
  { icon: '⚡', title: 'Speed & Scale', text: 'We engineer for performance. Our infrastructure delivers enterprise-grade speed and reliability at any scale.' },
  { icon: '🔓', title: 'Open Ecosystem', text: 'We integrate with the tools you already use. No walled gardens — just seamless, open workflows.' },
]

const models = [
  { icon: '🧠', tag: 'Reasoning · Multimodal', name: 'Gemini 3.5 Flash', provider: 'Google DeepMind', bio: 'Powers our AI Agent and prompt intelligence — understanding intent across text, image and video, and orchestrating the entire studio.' },
  { icon: '🍌', tag: 'Image Generation', name: 'Nano Banana Pro', provider: 'Google', bio: 'State-of-the-art text-to-image and precise in-context image editing, delivering photorealistic and brand-grade visuals.' },
  { icon: '🎬', tag: 'Video Generation', name: 'Veo', provider: 'Google DeepMind', bio: 'Cinematic text- and image-to-video with lifelike motion, coherent physics and output up to 4K resolution.' },
]
</script>

<template>
  <!-- PAGE HERO -->
  <section class="page-hero">
    <div class="container">
      <span class="section-label" v-fade-up>About MPTECHSG</span>
      <h1 v-fade-up>We Build the Future<br>of Creative AI</h1>
      <p v-fade-up>A Singapore-based AIGC technology company on a mission to make world-class AI content tools accessible to every business.</p>
    </div>
  </section>

  <!-- ABOUT INTRO -->
  <section class="section">
    <div class="container">
      <div class="about-grid">
        <div class="about-text" v-fade-up>
          <span class="section-label">Our Story</span>
          <h2 style="margin-bottom: var(--space-sm);">From Research to<br>Real-World Impact</h2>
          <p>
            Founded in Singapore, MPTECHSG emerged from a simple belief: that the power of AI-generated content should not be locked away in research labs — it should be in the hands of every creator, marketer, and innovator.
          </p>
          <p>
            Our team of AI researchers, engineers, and creative technologists work at the intersection of cutting-edge machine learning and human-centered design. We don't just build models — we build experiences that feel magical yet reliable.
          </p>
        </div>
        <div class="about-image" v-fade-up>
          <div style="font-size: 5rem;">🧠</div>
        </div>
      </div>
    </div>
  </section>

  <!-- MISSION / VISION -->
  <section class="section" style="background: var(--color-bg-soft);">
    <div class="container">
      <div class="about-grid">
        <div v-fade-up>
          <span class="section-label">Our Mission</span>
          <h2 style="margin-bottom: var(--space-sm);">Democratizing<br>Creative AI</h2>
          <p style="color: var(--color-text-secondary); font-size: var(--font-size-lg); line-height: 1.8;">
            To empower every business — regardless of size or technical capability — with production-grade AI content tools that amplify human creativity rather than replace it.
          </p>
        </div>
        <div v-fade-up>
          <span class="section-label">Our Vision</span>
          <h2 style="margin-bottom: var(--space-sm);">A World Where<br>Ideas Ship Instantly</h2>
          <p style="color: var(--color-text-secondary); font-size: var(--font-size-lg); line-height: 1.8;">
            We envision a future where the gap between "I have an idea" and "it's in front of my audience" is measured in seconds, not weeks — and where quality never compromises on speed.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- VALUES -->
  <section class="section">
    <div class="container">
      <div class="section-header" v-fade-up>
        <span class="section-label">Our Values</span>
        <h2 class="section-title">What Drives Us</h2>
        <p class="section-desc">The principles that guide every decision we make — from model architecture to customer support.</p>
      </div>

      <div class="values-grid">
        <div class="value-card" v-fade-up v-for="value in values" :key="value.title">
          <div class="value-icon">{{ value.icon }}</div>
          <h3>{{ value.title }}</h3>
          <p>{{ value.text }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- TECHNOLOGY / MODELS -->
  <section class="section" style="background: var(--color-bg-soft);">
    <div class="container">
      <div class="section-header" v-fade-up>
        <span class="section-label">Under the Hood</span>
        <h2 class="section-title">Powered by Frontier Models</h2>
        <p class="section-desc">Gravitex AI orchestrates the world's leading foundation models — including Google's Gemini, Nano Banana Pro and Veo — so you always create with the best model for the job.</p>
      </div>

      <div class="features-grid">
        <div class="feature-card" v-fade-up v-for="model in models" :key="model.name">
          <div class="feature-icon">{{ model.icon }}</div>
          <span style="display: inline-block; font-size: var(--font-size-xs); font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: var(--color-accent); margin-bottom: 0.4rem;">{{ model.tag }}</span>
          <h3 style="font-size: var(--font-size-lg);">{{ model.name }}</h3>
          <p style="font-size: var(--font-size-xs); font-weight: 600; color: var(--color-text-muted); margin-bottom: var(--space-xs);">{{ model.provider }}</p>
          <p>{{ model.bio }}</p>
        </div>
      </div>

      <p v-fade-up style="text-align: center; font-size: var(--font-size-sm); color: var(--color-text-muted); margin-top: var(--space-xl); max-width: 640px; margin-left: auto; margin-right: auto;">
        Our model-agnostic routing layer automatically selects and combines models per task — and lets us adopt new frontier models the moment they ship, with zero disruption to your workflow.
      </p>
    </div>
  </section>

  <!-- CTA -->
  <section class="section">
    <div class="container">
      <div class="cta-section" v-fade-up>
        <h2>Want to Join Our Team?</h2>
        <p>We're always looking for talented individuals who share our passion for AI and creativity.</p>
        <router-link to="/contact" class="btn btn-primary">View Open Positions</router-link>
      </div>
    </div>
  </section>
</template>
