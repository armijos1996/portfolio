/**
 * useReveal.js
 * Composable para animar elementos cuando entran al viewport.
 * Uso: llama a initReveal() dentro de onMounted()
 */
import { onMounted, onUnmounted } from 'vue'

export function useReveal(selector = '.reveal') {
  let observer = null

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            // Opcional: dejar de observar una vez visible
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    document.querySelectorAll(selector).forEach((el) => observer.observe(el))
  })

  onUnmounted(() => {
    if (observer) observer.disconnect()
  })
}
