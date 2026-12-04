import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCartStore = defineStore(
  'cart',
  () => {
    const items = ref([])

    const totalItems = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))

    const totalPrice = computed(() =>
      items.value.reduce((sum, item) => sum + item.price * item.quantity, 0),
    )

    const isEmpty = computed(() => items.value.length === 0)

    const makeKey = (productId, color) => `${productId}-${color}`

    const stockLimit = (stock) => (Number.isFinite(stock) && stock > 0 ? stock : Infinity)

    function addItem(product, quantity = 1, color = '') {
      if (!product?.id) return

      const key = makeKey(product.id, color)
      const existing = items.value.find((item) => item.key === key)
      const limit = stockLimit(product.stock)

      if (existing) {
        existing.quantity = Math.min(existing.quantity + quantity, stockLimit(existing.stock))
        return
      }

      items.value.push({
        key,
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        stock: product.stock,
        color,
        quantity: Math.min(quantity, limit),
      })
    }

    function removeItem(key) {
      items.value = items.value.filter((item) => item.key !== key)
    }

    function updateQuantity(key, quantity) {
      const item = items.value.find((entry) => entry.key === key)
      if (!item) return

      if (quantity <= 0) {
        removeItem(key)
        return
      }

      item.quantity = Math.min(quantity, stockLimit(item.stock))
    }

    function clearCart() {
      items.value = []
    }

    return {
      items,
      totalItems,
      totalPrice,
      isEmpty,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }
  },
  {
    persist: true,
  },
)
