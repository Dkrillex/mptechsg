<script setup>
const year = new Date().getFullYear()
</script>

<style scoped>
.footer-legal a {
  color: rgba(255, 255, 255, 0.6);
  transition: color var(--transition-fast);
}

.footer-legal a:hover {
  color: var(--color-white);
}
</style>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <router-link to="/" class="nav-logo">
            <span class="logo-icon">M</span>
            mptechsg
          </router-link>
          <p>Empowering the world's most innovative brands with cutting-edge AI-generated content technology. Based in Singapore, serving clients globally.</p>
          <div class="footer-social">
            <a href="https://www.linkedin.com/company/mptechsg" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
            <a href="https://twitter.com/mptechsg" target="_blank" rel="noopener noreferrer" aria-label="Twitter">𝕏</a>
            <a href="https://github.com/mptechsg" target="_blank" rel="noopener noreferrer" aria-label="GitHub">gh</a>
          </div>
        </div>
        <div class="footer-column">
          <h4>Navigation</h4>
          <router-link to="/">Home</router-link>
          <router-link to="/about">About Us</router-link>
          <router-link to="/services">Services</router-link>
          <router-link to="/contact">Contact</router-link>
        </div>
        <div class="footer-column">
          <h4>Product</h4>
          <a href="/app/index.html">Launch Studio</a>
          <router-link to="/services">Image Generation</router-link>
          <router-link to="/services">Video Studio</router-link>
          <router-link to="/services">Pricing</router-link>
        </div>
        <div class="footer-column">
          <h4>Contact</h4>
          <a href="mailto:hello@mptechsg.com">hello@mptechsg.com</a>
          <a href="https://maps.google.com/maps?q=10%20Anson%20Road%20Singapore" target="_blank" rel="noopener noreferrer">10 Anson Road, Singapore</a>
          <a href="tel:+6568172020">+65 6817 2020</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© {{ year }} MPTECHSG Pte. Ltd. All rights reserved.</span>
        <span class="footer-legal">
          <router-link to="/privacy">Privacy Policy</router-link>
          ·
          <router-link to="/terms">Terms of Service</router-link>
        </span>
      </div>
    </div>
  </footer>
</template>
