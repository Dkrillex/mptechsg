<template>
  <div class="studio-embed">
    <iframe
      class="studio-frame"
      src="https://jackie-canvas.vercel.app/"
      title="MPTECH AI Studio"
      allow="clipboard-read; clipboard-write; fullscreen"
      referrerpolicy="no-referrer-when-downgrade"
    />
  </div>
</template>

<style scoped>
.studio-embed {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: #0b0b0f;
}

.studio-frame {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}
</style>
