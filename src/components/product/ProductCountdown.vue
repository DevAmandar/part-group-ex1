<script setup>
import { useCountdown } from '@/composables/product/useCountdown'

const props = defineProps({
  durationMs: {
    type: Number,
    default: 0,
  },
})

const { parts } = useCountdown(props.durationMs)
</script>

<template>
  <div class="countdown">
    <div v-for="part in parts" :key="part.label" class="countdown-item">
      <div class="countdown-box">
        <span class="countdown-value">{{ part.value }}</span>
      </div>
      <span class="countdown-label">{{ part.label }}</span>
    </div>
  </div>
</template>

<style scoped>
.countdown {
  display: flex;
  gap: 16px;
}

.countdown-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.countdown-box {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--neutral-02);
  border-radius: 8px;
  padding: 12px 20px;
  min-width: 88px;
}

.countdown-value {
  font-size: var(--font-size-heading-5);
  font-weight: var(--font-weight-bold);
  color: var(--neutral-06);
  line-height: 1;
}

.countdown-label {
  font-size: var(--font-size-body-7);
  color: var(--neutral-04);
}
</style>
