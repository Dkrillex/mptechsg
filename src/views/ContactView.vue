<script setup>
import { reactive, ref } from 'vue'

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  company: '',
  interest: '',
  message: '',
})

const errors = reactive({
  firstName: '',
  lastName: '',
  email: '',
})

const submitting = ref(false)
const submitted = ref(false)

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const validateField = (field) => {
  const value = String(form[field] ?? '').trim()
  let message = ''

  if (['firstName', 'lastName', 'email'].includes(field) && !value) {
    message = 'This field is required'
  } else if (field === 'email' && value && !emailRegex.test(value)) {
    message = 'Please enter a valid email address'
  }

  errors[field] = message
  return !message
}

const validateForm = () => {
  const results = ['firstName', 'lastName', 'email'].map((f) => validateField(f))
  return results.every(Boolean)
}

const handleSubmit = () => {
  if (submitting.value) return
  if (!validateForm()) return

  submitting.value = true

  // Simulate sending (replace with actual API call)
  setTimeout(() => {
    submitting.value = false
    submitted.value = true

    setTimeout(() => {
      submitted.value = false
      form.firstName = ''
      form.lastName = ''
      form.email = ''
      form.company = ''
      form.interest = ''
      form.message = ''
    }, 3000)
  }, 1500)
}

const faqs = [
  { q: 'What industries do you serve?', a: 'We work with clients across e-commerce, media, advertising, education, gaming, and enterprise SaaS. Our AIGC platform is industry-agnostic and adapts to your specific use case.' },
  { q: 'How do you ensure content quality?', a: 'Every output goes through our multi-stage quality pipeline — including aesthetic scoring, factual verification (for text), and brand alignment checks. Enterprise plans include human-in-the-loop review options.' },
  { q: 'Is my data secure with MPTECHSG?', a: 'Data security is foundational. We follow SOC 2 Type II practices, are GDPR compliant, and offer private deployment options for enterprise clients. Your data is never used to train models for other customers.' },
  { q: 'Do you offer custom model training?', a: 'Yes! Our Enterprise plan includes custom fine-tuning on your brand assets. This ensures all AI-generated content matches your unique visual identity and brand voice perfectly.' },
  { q: 'Can I integrate MPTECHSG with my existing tools?', a: 'Yes — we offer REST & GraphQL APIs, SDKs for Python/Node.js/Go, and integrations with popular platforms like WordPress, Shopify, Figma, and Adobe Creative Cloud.' },
]
</script>

<template>
  <!-- PAGE HERO -->
  <section class="page-hero">
    <div class="container">
      <span class="section-label" v-fade-up>Get in Touch</span>
      <h1 v-fade-up>Let's Build Something<br>Amazing Together</h1>
      <p v-fade-up>Have a question about our AIGC platform? Want to explore enterprise solutions? Or just want to say hi? Drop us a message below.</p>
    </div>
  </section>

  <!-- CONTACT SECTION -->
  <section class="section">
    <div class="container">
      <div class="contact-grid">
        <!-- Left: Contact Info -->
        <div class="contact-info" v-fade-up>
          <span class="section-label">Contact Info</span>
          <h2 style="margin-bottom: var(--space-sm);">We'd Love to<br>Hear From You</h2>
          <p>Our team typically responds within 24 hours. For enterprise inquiries, expect a same-day response from our solutions team.</p>

          <div class="contact-details" style="margin-top: var(--space-xl);">
            <div class="contact-item">
              <div class="contact-item-icon">📧</div>
              <div class="contact-item-text">
                <strong>Email Us</strong>
                <a href="mailto:hello@mptechsg.com">hello@mptechsg.com</a>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-item-icon">📞</div>
              <div class="contact-item-text">
                <strong>Call Us</strong>
                <a href="tel:+6568172020">+65 6817 2020</a>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-item-icon">📍</div>
              <div class="contact-item-text">
                <strong>Visit Us</strong>
                <span>10 Anson Road, #12-05<br>Singapore 079903</span>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-item-icon">🕐</div>
              <div class="contact-item-text">
                <strong>Business Hours</strong>
                <span>Mon – Fri: 9:00 – 18:00 (SGT)</span>
              </div>
            </div>
          </div>

        </div>

        <!-- Right: Contact Form -->
        <div v-fade-up>
          <form class="contact-form" @submit.prevent="handleSubmit" novalidate>
            <h3 style="margin-bottom: var(--space-lg);">Send Us a Message</h3>

            <div class="form-row">
              <div class="form-group">
                <label for="firstName">First Name</label>
                <input
                  type="text" id="firstName" v-model="form.firstName"
                  :class="{ error: errors.firstName }"
                  placeholder="John"
                  @blur="validateField('firstName')"
                  @input="errors.firstName && validateField('firstName')"
                >
                <div v-if="errors.firstName" class="error-message">{{ errors.firstName }}</div>
              </div>
              <div class="form-group">
                <label for="lastName">Last Name</label>
                <input
                  type="text" id="lastName" v-model="form.lastName"
                  :class="{ error: errors.lastName }"
                  placeholder="Doe"
                  @blur="validateField('lastName')"
                  @input="errors.lastName && validateField('lastName')"
                >
                <div v-if="errors.lastName" class="error-message">{{ errors.lastName }}</div>
              </div>
            </div>

            <div class="form-group">
              <label for="email">Work Email</label>
              <input
                type="email" id="email" v-model="form.email"
                :class="{ error: errors.email }"
                placeholder="john@company.com"
                @blur="validateField('email')"
                @input="errors.email && validateField('email')"
              >
              <div v-if="errors.email" class="error-message">{{ errors.email }}</div>
            </div>

            <div class="form-group">
              <label for="company">Company</label>
              <input type="text" id="company" v-model="form.company" placeholder="Acme Inc.">
            </div>

            <div class="form-group">
              <label for="interest">I'm interested in...</label>
              <select id="interest" v-model="form.interest">
                <option value="" disabled>Select an option</option>
                <option value="image">AI Image Generation</option>
                <option value="video">AI Video Studio</option>
                <option value="apps">AI Apps</option>
                <option value="audio">AI Audio</option>
                <option value="api">Enterprise API & Integration</option>
                <option value="training">LoRA / Custom Model Training</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div class="form-group">
              <label for="message">Message</label>
              <textarea id="message" v-model="form.message" placeholder="Tell us about your project, timeline, and any specific requirements..."></textarea>
            </div>

            <button
              type="submit"
              class="btn btn-accent"
              style="width: 100%; justify-content: center; padding: 0.9rem;"
              :style="submitted ? 'background: #22c55e;' : ''"
              :disabled="submitting"
            >
              {{ submitting ? 'Sending...' : submitted ? 'Sent! ✓' : 'Send Message →' }}
            </button>

            <div v-if="submitted" class="form-success">Thank you! We'll be in touch within 24 hours.</div>

            <p style="font-size: var(--font-size-xs); color: var(--color-text-muted); text-align: center; margin-top: var(--space-sm);">
              By submitting, you agree to our <a href="/privacy" style="color: var(--color-accent);">Privacy Policy</a>.
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>

  <!-- MAP / LOCATION -->
  <section class="section-bg-alt">
    <div class="container">
      <div class="section-header" v-fade-up>
        <span class="section-label">Our Location</span>
        <h2 class="section-title">Based in Singapore</h2>
        <p class="section-desc">Our headquarters in the heart of Singapore's business district — easily accessible by MRT (Tanjong Pagar station).</p>
      </div>
      <div class="map-embed" v-fade-up>
        <iframe
          title="MPTECHSG HQ — 10 Anson Road, Singapore"
          src="https://maps.google.com/maps?q=10%20Anson%20Road%20International%20Plaza%20Singapore&t=&z=16&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="100%"
          style="border: 0;"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
        ></iframe>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="section">
    <div class="container">
      <div class="section-header" v-fade-up>
        <span class="section-label">FAQ</span>
        <h2 class="section-title">Common Questions</h2>
        <p class="section-desc">Can't find what you're looking for? Reach out — we're happy to help.</p>
      </div>

      <div style="max-width: 800px; margin: 0 auto; display: flex; flex-direction: column; gap: var(--space-sm);">
        <details
          v-fade-up
          v-for="faq in faqs"
          :key="faq.q"
          style="padding: var(--space-md) var(--space-lg); background: var(--color-bg-soft); border-radius: 12px; cursor: pointer; transition: background var(--transition-fast);"
        >
          <summary style="font-weight: 600; font-size: var(--font-size-base); color: var(--color-text); list-style: none; display: flex; justify-content: space-between; align-items: center;">
            {{ faq.q }}
            <span style="font-size: 1.2rem; color: var(--color-accent);">+</span>
          </summary>
          <p style="margin-top: var(--space-sm); font-size: var(--font-size-sm); color: var(--color-text-secondary); line-height: 1.7;">
            {{ faq.a }}
          </p>
        </details>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="section" style="padding-bottom: var(--space-3xl);">
    <div class="container">
      <div class="cta-section" v-fade-up>
        <h2>Prefer to Talk First?</h2>
        <p>Book a free 30-minute consultation with our solutions team — no strings attached.</p>
        <a href="mailto:sales@mptechsg.com?subject=Booking%20a%20consultation%20with%20MPTECHSG&body=Hi%20MPTECHSG%20team%2C%20I%27d%20like%20to%20schedule%20a%2030-minute%20consultation." class="btn btn-primary">Schedule a Call</a>
      </div>
    </div>
  </section>
</template>
