<script setup>
import { useCartStore } from '@/stores/cart.store'
import CartPageShell from '@/components/cart/CartPageShell.vue'
import CartItemsTable from '@/components/cart/CartItemsTable.vue'
import CartSummary from '@/components/cart/CartSummary.vue'
import CouponForm from '@/components/cart/CouponForm.vue'

const cartStore = useCartStore()

const updateQuantity = (key, quantity) => {
  cartStore.updateQuantity(key, quantity)
}

const removeItem = (key) => {
  cartStore.removeItem(key)
}
</script>

<template>
  <CartPageShell>
    <div class="grid grid-cols-1 gap-10 lg:grid-cols-3">
      <div class="lg:col-span-2">
        <CartItemsTable
          :items="cartStore.items"
          @update-quantity="updateQuantity"
          @remove="removeItem"
        />
      </div>

      <aside class="lg:col-span-1">
        <CartSummary :subtotal="cartStore.totalPrice" />
      </aside>
    </div>

    <CouponForm />
  </CartPageShell>
</template>
