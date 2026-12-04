<script setup>
import { X } from 'lucide-vue-next'
import QuantityControl from './QuantityControl.vue'

defineProps({
  items: {
    type: Array,
    default: () => [],
  },
})

defineEmits(['update-quantity', 'remove'])

const formatPrice = (value) => `$${Number(value || 0).toFixed(2)}`
</script>

<template>
  <div class="w-full overflow-x-auto">
    <table v-if="items.length" class="w-full min-w-[640px] border-collapse text-left">
      <thead>
        <tr class="border-b border-[#6C7275]">
          <th scope="col" class="pb-4 text-body-6 font-semibold text-neutral-07">Product</th>
          <th scope="col" class="w-40 pb-4 text-body-6 font-semibold text-neutral-07">Quantity</th>
          <th scope="col" class="w-28 pb-4 text-body-6 font-semibold text-neutral-07">Price</th>
          <th scope="col" class="w-32 pb-4 text-right text-body-6 font-semibold text-neutral-07">
            Subtotal
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in items" :key="item.key">
          <td class="py-5 pr-4 align-middle">
            <div class="flex items-center gap-4">
              <img
                :src="item.thumbnail"
                :alt="item.title"
                class="size-20 shrink-0 rounded-lg object-cover"
              />
              <div class="flex flex-col gap-1">
                <p class="text-body-5 font-semibold text-neutral-07">{{ item.title }}</p>
                <p class="text-body-6 text-neutral-04">Color: {{ item.color }}</p>
                <button
                  type="button"
                  class="flex items-center gap-1.5 self-start text-body-6 font-bold text-neutral-04 transition-colors hover:text-neutral-07"
                  @click="$emit('remove', item.key)"
                >
                  <X class="size-4" />
                  <span>Remove</span>
                </button>
              </div>
            </div>
          </td>
          <td class="py-5 pr-4 align-middle">
            <QuantityControl
              :model-value="item.quantity"
              :min="1"
              :max="item.stock || Infinity"
              :label="item.title"
              @update:model-value="(quantity) => $emit('update-quantity', item.key, quantity)"
            />
          </td>
          <td class="py-5 pr-4 align-middle text-body-6 text-neutral-07">
            {{ formatPrice(item.price) }}
          </td>
          <td class="py-5 align-middle text-right text-body-6 font-bold text-neutral-07">
            {{ formatPrice(item.price * item.quantity) }}
          </td>
        </tr>
      </tbody>
    </table>

    <div v-else class="py-16 text-center">
      <p class="text-body-5 font-semibold text-neutral-07">Your cart is empty</p>
      <p class="mt-2 text-body-6 text-neutral-04">Add products to start shopping.</p>
    </div>
  </div>
</template>
