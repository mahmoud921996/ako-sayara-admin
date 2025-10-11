import { ref, computed, onUnmounted } from 'vue'

export function useResendCounter(initialSeconds = 60) {
  const secondsLeft = ref(0)
  const timer = ref(null)

  const isResendAvailable = computed(() => secondsLeft.value === 0)

  const startCounter = () => {
    if (timer.value) clearInterval(timer.value)
    secondsLeft.value = initialSeconds

    timer.value = setInterval(() => {
      if (secondsLeft.value > 0) {
        secondsLeft.value--
      } else {
        clearInterval(timer.value)
        timer.value = null
      }
    }, 1000)
  }

  onUnmounted(() => {
    if (timer.value) {
      clearInterval(timer.value)
      timer.value = null
    }
  })

  return {
    secondsLeft,
    isResendAvailable,
    startCounter,
  }
}
