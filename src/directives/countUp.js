// v-count-up: animates a number from 0 to its final value when it scrolls into view.
// The element's text content (e.g. "50M+", "99.9%") defines the target and suffix.

export const countUp = {
  mounted(el) {
    const text = el.textContent.trim()
    const suffix = text.replace(/[\d.]/g, '')
    const target = parseFloat(text)
    const isDecimal = text.includes('.')

    if (Number.isNaN(target)) return

    const animate = () => {
      const duration = 2000
      const start = performance.now()

      const update = (now) => {
        const elapsed = now - start
        const progress = Math.min(elapsed / duration, 1)
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3)
        const current = target * eased

        el.textContent =
          (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix

        if (progress < 1) {
          requestAnimationFrame(update)
        }
      }
      requestAnimationFrame(update)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate()
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.5 },
    )

    observer.observe(el)
    el._countUpObserver = observer
  },
  unmounted(el) {
    if (el._countUpObserver) {
      el._countUpObserver.disconnect()
      delete el._countUpObserver
    }
  },
}
