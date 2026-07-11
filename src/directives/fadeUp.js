// v-fade-up: reveals an element with a fade/slide-up animation when it scrolls into view.
// Mirrors the original IntersectionObserver behaviour from assets/js/main.js.

export const fadeUp = {
  mounted(el) {
    el.classList.add('fade-up')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px',
      },
    )

    observer.observe(el)
    el._fadeUpObserver = observer
  },
  unmounted(el) {
    if (el._fadeUpObserver) {
      el._fadeUpObserver.disconnect()
      delete el._fadeUpObserver
    }
  },
}
