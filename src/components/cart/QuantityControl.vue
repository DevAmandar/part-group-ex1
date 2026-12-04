<script setup>
import { Minus, Plus } from 'lucide-vue-next'

const model = defineModel({ type: Number, required: true })

const props = defineProps({
  min: {
    type: Number,
    default: 1,
  },
  max: {
    type: Number,
    default: Infinity,
  },
  label: {
    type: String,
    default: 'Quantity',
  },
})

const decrease = () => {
  if (model.value > props.min) model.value -= 1
}

const increase = () => {
  if (model.value < props.max) model.value += 1
}
</script>

<template>
  <div class="flex w-fit items-center overflow-hidden rounded-lg border border-neutral-03">
    <button
      type="button"
      class="flex items-center p-2.5 text-neutral-05 transition-colors hover:bg-neutral-02 disabled:cursor-not-allowed disabled:opacity-40"
      :aria-label="`Decrease ${label.toLowerCase()}`"
      :disabled="model <= min"
      @click="decrease"
    >
      <Minus class="size-4" />
    </button>
    <span class="min-w-8 text-center text-body-6 font-medium text-neutral-06">{{ model }}</span>
    <button
      type="button"
      class="flex items-center p-2.5 text-neutral-05 transition-colors hover:bg-neutral-02 disabled:cursor-not-allowed disabled:opacity-40"
      :aria-label="`Increase ${label.toLowerCase()}`"
      :disabled="model >= max"
      @click="increase"
    >
      <Plus class="size-4" />
    </button>
  </div>
</template>
