<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const isPrivacy = computed(() => route.name === 'privacy')

const lastUpdated = 'July 2026'

const privacySections = [
  { h: '1. Information We Collect', p: 'We collect the information you provide when you create an account, contact us, or use the MPTECHSG platform — including your name, email, company, and the prompts and assets you generate. We also collect usage and device data to operate and improve the service.' },
  { h: '2. How We Use Your Data', p: 'Your data is used to deliver and improve generation services, provide support, process billing, and keep the platform secure. We never sell your personal data, and your private prompts and generated content are never used to train models for other customers.' },
  { h: '3. Data Storage & Security', p: 'Data is encrypted in transit and at rest. We are SOC 2 Type II aligned and GDPR compliant, and offer private deployment options for enterprise customers who require data isolation.' },
  { h: '4. Your Rights', p: 'You may access, export, correct, or delete your personal data at any time. To exercise these rights, contact us at privacy@mptechsg.com and we will respond within 30 days.' },
  { h: '5. Cookies', p: 'We use essential and analytics cookies to keep you signed in and understand product usage. You can control non-essential cookies through your browser settings.' },
  { h: '6. Contact', p: 'Questions about this policy? Email privacy@mptechsg.com or write to us at 10 Anson Road, #12-05, Singapore 079903.' },
]

const termsSections = [
  { h: '1. Acceptance of Terms', p: 'By accessing or using the MPTECHSG platform, you agree to these Terms of Service. If you are using the service on behalf of an organization, you represent that you have authority to bind that organization.' },
  { h: '2. Use of the Service', p: 'You may use the platform to generate images, video, audio, and other content in accordance with these terms and applicable law. You are responsible for the prompts you submit and the content you generate and publish.' },
  { h: '3. Content Ownership & License', p: 'You retain ownership of the content you create. Paid plans include a commercial license to use your generated content. You grant us a limited license to process your inputs solely to deliver the service.' },
  { h: '4. Acceptable Use', p: 'You may not use the service to create unlawful, infringing, deceptive, or harmful content, or to violate the rights of others. We reserve the right to suspend accounts that breach this policy.' },
  { h: '5. Billing & Credits', p: 'Subscriptions and credit packs are billed as described at checkout. Credits are consumed per generation according to the modality and quality selected. Fees are non-refundable except where required by law.' },
  { h: '6. Limitation of Liability', p: 'The service is provided "as is". To the maximum extent permitted by law, MPTECHSG is not liable for indirect or consequential damages arising from use of the platform.' },
  { h: '7. Changes', p: 'We may update these terms from time to time. Material changes will be communicated in advance. Continued use after changes take effect constitutes acceptance.' },
]

const sections = computed(() => (isPrivacy.value ? privacySections : termsSections))
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <span class="section-label" v-fade-up>Legal</span>
      <h1 v-fade-up>{{ isPrivacy ? 'Privacy Policy' : 'Terms of Service' }}</h1>
      <p v-fade-up>Last updated: {{ lastUpdated }}</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="legal-content" v-fade-up>
        <p class="legal-intro">
          {{ isPrivacy
            ? 'MPTECHSG is committed to protecting your privacy. This policy explains what data we collect, how we use it, and the choices you have.'
            : 'These terms govern your access to and use of the MPTECHSG platform and services. Please read them carefully.' }}
        </p>
        <div class="legal-section" v-for="s in sections" :key="s.h">
          <h2>{{ s.h }}</h2>
          <p>{{ s.p }}</p>
        </div>
        <p class="legal-note">
          This document is provided for general informational purposes and does not constitute legal advice.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.legal-content {
  max-width: 760px;
  margin: 0 auto;
}

.legal-intro {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  line-height: 1.8;
  margin-bottom: var(--space-xl);
}

.legal-section {
  margin-bottom: var(--space-lg);
}

.legal-section h2 {
  font-size: var(--font-size-xl);
  margin-bottom: var(--space-xs);
}

.legal-section p {
  color: var(--color-text-secondary);
  line-height: 1.8;
}

.legal-note {
  margin-top: var(--space-xl);
  padding-top: var(--space-lg);
  border-top: 1px solid var(--color-border);
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}
</style>
