/**
 * useTypewriter.js
 * Composable reutilizable para el efecto de escritura animada.
 */
import { ref, onMounted, onUnmounted } from 'vue'

export function useTypewriter(words = [], { typingSpeed = 70, deletingSpeed = 40, pauseMs = 1800 } = {}) {
  const displayed = ref('')
  let wordIdx = 0
  let charIdx = 0
  let deleting = false
  let timer = null

  function tick() {
    const current = words[wordIdx]

    if (!deleting) {
      displayed.value = current.slice(0, ++charIdx)
      if (charIdx === current.length) {
        deleting = true
        timer = setTimeout(tick, pauseMs)
        return
      }
      timer = setTimeout(tick, typingSpeed)
    } else {
      displayed.value = current.slice(0, --charIdx)
      if (charIdx === 0) {
        deleting = false
        wordIdx = (wordIdx + 1) % words.length
        timer = setTimeout(tick, 400)
        return
      }
      timer = setTimeout(tick, deletingSpeed)
    }
  }

  onMounted(() => { timer = setTimeout(tick, 600) })
  onUnmounted(() => clearTimeout(timer))

  return { displayed }
}
