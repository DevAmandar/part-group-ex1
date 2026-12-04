import { ref, computed, onMounted, onUnmounted } from 'vue'

export function useCountdown(durationMs) {
  const remaining = ref(Math.max(0, durationMs))
  let timerId = null

  const pad = (value) => String(value).padStart(2, '0')

  const parts = computed(() => {
    const total = Math.max(0, Math.floor(remaining.value / 1000))
    const days = Math.floor(total / 86400)
    const hours = Math.floor((total % 86400) / 3600)
    const minutes = Math.floor((total % 3600) / 60)
    const seconds = total % 60

    return [
      { value: pad(days), label: 'days' },
      { value: pad(hours), label: 'hours' },
      { value: pad(minutes), label: 'minutes' },
      { value: pad(seconds), label: 'seconds' },
    ]
  })

  const stop = () => {
    if (timerId) {
      clearInterval(timerId)
      timerId = null
    }
  }

  const start = () => {
    if (timerId) return
    timerId = setInterval(() => {
      remaining.value = Math.max(0, remaining.value - 1000)
      if (remaining.value === 0) stop()
    }, 1000)
  }

  onMounted(start)
  onUnmounted(stop)

  return { remaining, parts }
}
