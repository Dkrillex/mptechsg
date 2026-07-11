<script setup>
const services = [
  { num: '01', title: 'AI Image Generation', text: 'Text-to-image and image-to-image with 300K+ community models — Flux Dev/Schnell, SDXL, Juggernaut XL, Nano Banana Pro and more. Full control over LoRA, samplers, CFG scale, steps, seed, VAE, upscaling and face repair.', tags: ['Text-to-Image', 'LoRA & ControlNet', 'HD Upscaling'] },
  { num: '02', title: 'AI Video Studio', text: 'Generate cinematic video from a prompt or first/last frame. Choose Gravitex Ultra, Depth, Lite, Wan AI, Kling or Vidu — with 3–10s clips, up to 4K resolution and standard or quality modes.', tags: ['Text/Image-to-Video', 'Up to 4K', 'Keyframe Control'] },
  { num: '03', title: 'AI Apps', text: 'A gallery of one-click creative tools: face swap, AI filters, background removal, image enhancement, line-art coloring, outpainting, virtual makeup, style transfer, object erase, anime-fication and old-photo restoration.', tags: ['Face Swap', 'Background Removal', 'Photo Restore'] },
  { num: '04', title: 'AI Agent (Creative Copilot)', text: 'A conversational assistant that writes and optimizes prompts, recommends the right model and parameters, and guides you through image, video and effects workflows in natural language.', tags: ['Prompt Optimization', 'Model Advisor', 'Chat Assistant'] },
  { num: '05', title: 'AI Characters', text: 'Chat and roleplay with lifelike AI characters across anime, gaming, film and original IP — or publish your own. A social, community-driven layer built on top of generation.', tags: ['Roleplay Chat', 'Custom Personas', 'Community'] },
  { num: '06', title: 'AI Audio', text: 'Compose original music, clone voices, synthesize speech and design sound effects with MusicGen, Voice Clone, Sound FX and Text-to-Speech models across 8+ genres and flexible durations.', tags: ['Music Generation', 'Voice Cloning', 'Text-to-Speech'] },
]

const platformTools = [
  { icon: '🖌️', title: 'Canvas', text: 'Real-time AI painting with brushes, layers and in-canvas generation.' },
  { icon: '⚙️', title: 'ComfyUI Workflows', text: 'Visual node editor to build and share custom AI pipelines.' },
  { icon: '🧠', title: 'LoRA Training', text: 'Train your own LoRA for custom styles and characters.' },
  { icon: '🏛️', title: 'Model Marketplace', text: 'Browse 300K+ AI models across every style and category.' },
  { icon: '👥', title: 'Community Hub', text: 'Discover inspiration, share creations and join the discussion.' },
  { icon: '🏆', title: 'Daily Challenges', text: 'Join themed creation challenges and earn rewards.' },
]

const process = [
  { num: '1', title: 'Discovery', text: 'We learn your brand, audience, and goals.' },
  { num: '2', title: 'Strategy', text: 'Tailored AIGC roadmap for your use case.' },
  { num: '3', title: 'Prototyping', text: 'Fast iterative outputs for your feedback.' },
  { num: '4', title: 'Production', text: 'Full-scale generation with quality assurance.' },
  { num: '5', title: 'Optimization', text: 'Continuous improvement from performance data.' },
]

const plans = [
  {
    name: 'Starter',
    tagline: 'For individuals & small teams',
    price: '$0',
    priceNote: 'Free forever',
    featured: false,
    features: [
      { ok: true, text: 'Daily free credits' },
      { ok: true, text: 'Image, video & audio generation' },
      { ok: true, text: 'Access to 300K+ community models' },
      { ok: false, text: 'Commercial license' },
      { ok: false, text: 'LoRA training & API access' },
    ],
    ctaText: 'Get Started Free',
    ctaClass: 'btn-outline',
    launch: true,
  },
  {
    name: 'Pro',
    tagline: 'For growing businesses',
    price: '$49',
    priceNote: 'per month',
    featured: true,
    features: [
      { ok: true, text: 'High monthly credit pool' },
      { ok: true, text: 'HD & 4K priority generation' },
      { ok: true, text: 'Commercial license included' },
      { ok: true, text: 'LoRA training & ComfyUI workflows' },
      { ok: false, text: 'Dedicated infrastructure & SSO' },
    ],
    ctaText: 'Start Free Trial',
    ctaClass: 'btn-accent',
    launch: true,
  },
  {
    name: 'Enterprise',
    tagline: 'For large organizations',
    price: 'Custom',
    priceNote: 'Tailored to your needs',
    featured: false,
    features: [
      { ok: true, text: 'Unlimited credits' },
      { ok: true, text: 'Maximum quality + priority queue' },
      { ok: true, text: 'Custom workflows, SSO & audit logs' },
      { ok: true, text: 'Dedicated API infrastructure' },
      { ok: true, text: 'Private model training + support' },
    ],
    ctaText: 'Contact Sales',
    ctaClass: 'btn-outline',
    launch: false,
  },
]
</script>

<template>
  <!-- PAGE HERO -->
  <section class="page-hero">
    <div class="container">
      <span class="section-label" v-fade-up>Gravitex AI — The Studio</span>
      <h1 v-fade-up>One AI Studio for<br>Image, Video, Audio & More</h1>
      <p v-fade-up>Gravitex AI gives you everything you need to create with AI in a single workspace — powered by 300K+ models. No installs, no setup. Start free in your browser.</p>
      <div class="hero-actions" style="justify-content: center; margin-top: var(--space-lg);" v-fade-up>
        <a href="/app/index.html" class="btn btn-accent">Launch Studio — Free →</a>
      </div>
    </div>
  </section>

  <!-- CORE SERVICES -->
  <section class="section">
    <div class="container">
      <div class="section-header" v-fade-up>
        <span class="section-label">Core Modules</span>
        <h2 class="section-title">Six Powerful Ways to Create</h2>
        <p class="section-desc">Every generation modality lives in one seamless studio — switch modes without ever leaving your workflow.</p>
      </div>

      <div class="services-grid">
        <div class="service-card" v-fade-up v-for="service in services" :key="service.num">
          <div class="service-number">{{ service.num }}</div>
          <h3>{{ service.title }}</h3>
          <p>{{ service.text }}</p>
          <div class="service-tags">
            <span class="service-tag" v-for="tag in service.tags" :key="tag">{{ tag }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- AIGC PIPELINE -->
  <section class="section">
    <div class="container">
      <div class="section-header" v-fade-up>
        <span class="section-label">How It Works</span>
        <h2 class="section-title">The AIGC Creation Pipeline</h2>
        <p class="section-desc">From a single idea to a finished, publish-ready asset — here's how content flows through Gravitex AI.</p>
      </div>

      <div class="pipeline-wrap" v-fade-up>
        <svg class="pipeline-svg" viewBox="0 0 1160 250" role="img" aria-label="AIGC creation pipeline: Describe, Configure, Generate, Refine, Publish">
          <defs>
            <linearGradient id="genGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#4f46e5" />
              <stop offset="100%" stop-color="#a855f7" />
            </linearGradient>
            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="#c7cbd6" />
            </marker>
          </defs>

          <!-- connectors -->
          <line x1="219" y1="135" x2="242" y2="135" stroke="#c7cbd6" stroke-width="2" marker-end="url(#arrow)" />
          <line x1="450" y1="135" x2="473" y2="135" stroke="#c7cbd6" stroke-width="2" marker-end="url(#arrow)" />
          <line x1="681" y1="135" x2="704" y2="135" stroke="#c7cbd6" stroke-width="2" marker-end="url(#arrow)" />
          <line x1="912" y1="135" x2="935" y2="135" stroke="#c7cbd6" stroke-width="2" marker-end="url(#arrow)" />

          <!-- Stage 1: Describe -->
          <g>
            <rect x="15" y="60" width="200" height="150" rx="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <circle cx="37" cy="82" r="13" fill="#eef2ff" />
            <text x="37" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#4f46e5">1</text>
            <circle cx="115" cy="108" r="24" fill="#eef2ff" />
            <text x="115" y="117" text-anchor="middle" font-size="24">💬</text>
            <text x="115" y="158" text-anchor="middle" font-size="16" font-weight="700" fill="#1e293b">Describe</text>
            <text x="115" y="180" text-anchor="middle" font-size="11.5" fill="#64748b">Prompt, brief or</text>
            <text x="115" y="196" text-anchor="middle" font-size="11.5" fill="#64748b">reference image</text>
          </g>

          <!-- Stage 2: Configure -->
          <g>
            <rect x="246" y="60" width="200" height="150" rx="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <circle cx="268" cy="82" r="13" fill="#eef2ff" />
            <text x="268" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#4f46e5">2</text>
            <circle cx="346" cy="108" r="24" fill="#eef2ff" />
            <text x="346" y="117" text-anchor="middle" font-size="24">🎛️</text>
            <text x="346" y="158" text-anchor="middle" font-size="16" font-weight="700" fill="#1e293b">Configure</text>
            <text x="346" y="180" text-anchor="middle" font-size="11.5" fill="#64748b">Choose model &amp;</text>
            <text x="346" y="196" text-anchor="middle" font-size="11.5" fill="#64748b">tune parameters</text>
          </g>

          <!-- Stage 3: Generate (highlighted) -->
          <g>
            <rect x="477" y="52" width="200" height="166" rx="18" fill="url(#genGrad)" />
            <circle cx="499" cy="76" r="13" fill="rgba(255,255,255,0.25)" />
            <text x="499" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">3</text>
            <circle cx="577" cy="104" r="24" fill="rgba(255,255,255,0.2)" />
            <text x="577" y="113" text-anchor="middle" font-size="24">✨</text>
            <text x="577" y="154" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff">Generate</text>
            <text x="577" y="176" text-anchor="middle" font-size="11.5" fill="rgba(255,255,255,0.9)">Engine routes to the</text>
            <text x="577" y="192" text-anchor="middle" font-size="11.5" fill="rgba(255,255,255,0.9)">best model · Image ·</text>
            <text x="577" y="207" text-anchor="middle" font-size="11.5" fill="rgba(255,255,255,0.9)">Video · Audio</text>
          </g>

          <!-- Stage 4: Refine -->
          <g>
            <rect x="708" y="60" width="200" height="150" rx="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <circle cx="730" cy="82" r="13" fill="#eef2ff" />
            <text x="730" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#4f46e5">4</text>
            <circle cx="808" cy="108" r="24" fill="#eef2ff" />
            <text x="808" y="117" text-anchor="middle" font-size="24">🪄</text>
            <text x="808" y="158" text-anchor="middle" font-size="16" font-weight="700" fill="#1e293b">Refine</text>
            <text x="808" y="180" text-anchor="middle" font-size="11.5" fill="#64748b">Upscale &amp; edit</text>
            <text x="808" y="196" text-anchor="middle" font-size="11.5" fill="#64748b">with AI apps</text>
          </g>

          <!-- Stage 5: Publish -->
          <g>
            <rect x="939" y="60" width="200" height="150" rx="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5" />
            <circle cx="961" cy="82" r="13" fill="#eef2ff" />
            <text x="961" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#4f46e5">5</text>
            <circle cx="1039" cy="108" r="24" fill="#eef2ff" />
            <text x="1039" y="117" text-anchor="middle" font-size="24">🚀</text>
            <text x="1039" y="158" text-anchor="middle" font-size="16" font-weight="700" fill="#1e293b">Publish</text>
            <text x="1039" y="180" text-anchor="middle" font-size="11.5" fill="#64748b">Export, share</text>
            <text x="1039" y="196" text-anchor="middle" font-size="11.5" fill="#64748b">or ship via API</text>
          </g>
        </svg>
      </div>
    </div>
  </section>

  <!-- PLATFORM TOOLS -->
  <section class="section" style="background: var(--color-bg-soft);">
    <div class="container">
      <div class="section-header" v-fade-up>
        <span class="section-label">Platform & Tools</span>
        <h2 class="section-title">Built for Pros and Creators Alike</h2>
        <p class="section-desc">Beyond generation, a full ecosystem of professional tooling and a thriving creator community.</p>
      </div>

      <div class="features-grid">
        <div class="feature-card" v-fade-up v-for="tool in platformTools" :key="tool.title">
          <div class="feature-icon">{{ tool.icon }}</div>
          <h3>{{ tool.title }}</h3>
          <p>{{ tool.text }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- PROCESS -->
  <section class="section" style="background: var(--color-bg-soft);">
    <div class="container">
      <div class="section-header" v-fade-up>
        <span class="section-label">Our Process</span>
        <h2 class="section-title">How We Deliver Results</h2>
        <p class="section-desc">A proven 5-step methodology that ensures every AIGC project exceeds expectations.</p>
      </div>

      <div class="process-grid-5">
        <div style="text-align: center;" v-fade-up v-for="step in process" :key="step.num">
          <div style="width: 56px; height: 56px; background: var(--color-accent); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 1.2rem; margin: 0 auto var(--space-sm);">{{ step.num }}</div>
          <h3 style="font-size: var(--font-size-base); margin-bottom: 0.3rem;">{{ step.title }}</h3>
          <p style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">{{ step.text }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- PRICING -->
  <section class="section">
    <div class="container">
      <div class="section-header" v-fade-up>
        <span class="section-label">Pricing</span>
        <h2 class="section-title">Flexible Plans for Every Stage</h2>
        <p class="section-desc">Start free, scale as you grow. Enterprise plans include dedicated support and custom model training.</p>
      </div>

      <div class="pricing-grid-3">
        <div
          class="feature-card"
          v-fade-up
          v-for="plan in plans"
          :key="plan.name"
          :style="plan.featured
            ? 'text-align: center; padding: var(--space-xl) var(--space-lg); border-color: var(--color-accent); box-shadow: 0 0 0 1px var(--color-accent), var(--shadow-lg); position: relative;'
            : 'text-align: center; padding: var(--space-xl) var(--space-lg);'"
        >
          <div v-if="plan.featured" style="position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: var(--color-accent); color: white; padding: 0.25rem 1rem; border-radius: 100px; font-size: var(--font-size-xs); font-weight: 600;">MOST POPULAR</div>
          <h3 style="margin-bottom: 0.3rem;">{{ plan.name }}</h3>
          <p style="font-size: var(--font-size-sm); color: var(--color-text-muted); margin-bottom: var(--space-md);">{{ plan.tagline }}</p>
          <div style="font-size: 2.5rem; font-weight: 800; color: var(--color-primary); margin-bottom: 0.2rem;">{{ plan.price }}</div>
          <p style="font-size: var(--font-size-sm); color: var(--color-text-muted); margin-bottom: var(--space-lg);">{{ plan.priceNote }}</p>
          <ul style="text-align: left; display: flex; flex-direction: column; gap: 0.6rem; margin-bottom: var(--space-xl);">
            <li
              v-for="(feat, i) in plan.features"
              :key="i"
              :style="`font-size: var(--font-size-sm); color: ${feat.ok ? 'var(--color-text-secondary)' : 'var(--color-text-muted)'}; display: flex; align-items: center; gap: 0.5rem;`"
            >
              <span :style="feat.ok ? 'color: #22c55e;' : 'color: var(--color-text-muted);'">{{ feat.ok ? '✓' : '✗' }}</span> {{ feat.text }}
            </li>
          </ul>
          <a v-if="plan.launch" href="/app/index.html" class="btn" :class="plan.ctaClass" style="width: 100%; justify-content: center;">{{ plan.ctaText }}</a>
          <router-link v-else to="/contact" class="btn" :class="plan.ctaClass" style="width: 100%; justify-content: center;">{{ plan.ctaText }}</router-link>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="section">
    <div class="container">
      <div class="cta-section" v-fade-up>
        <h2>Not Sure Which Plan Fits?</h2>
        <p>Our solutions team will help you find the perfect setup for your content goals and budget.</p>
        <router-link to="/contact" class="btn btn-primary">Schedule a Consultation</router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pipeline-wrap {
  max-width: 1000px;
  margin: 0 auto;
  overflow-x: auto;
  padding: var(--space-sm) 0;
  -webkit-overflow-scrolling: touch;
}

.pipeline-svg {
  display: block;
  width: 100%;
  min-width: 760px;
  height: auto;
}
</style>
