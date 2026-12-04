<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Star, ChevronDown, Heart, Minus, Plus, ShoppingCart } from 'lucide-vue-next'

import api from '@/services/api'
import { useCartStore } from '@/stores/cart.store'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import ProductGallery from '@/components/product/ProductGallery.vue'
import ProductCountdown from '@/components/product/ProductCountdown.vue'
import ProductTabs from '@/components/product/ProductTabs.vue'

const DISCOUNT_DURATION_MS = ((2 * 24 + 12) * 60 * 60 + 45 * 60 + 5) * 1000

const route = useRoute()
const cartStore = useCartStore()
const product = ref(null)
const isLoading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const { data } = await api.get(`/products/${route.params.id}`)
    product.value = data
  } catch (err) {
    error.value = 'Failed to load product data'
    console.error(err)
  } finally {
    isLoading.value = false
  }
})

const WEEKS_MS = 7 * 24 * 60 * 60 * 1000

const isNew = computed(() => {
  if (!product.value?.meta?.createdAt) return false
  const createdAt = new Date(product.value.meta.createdAt).getTime()
  return Date.now() - createdAt < WEEKS_MS
})

const originalPrice = computed(() => {
  if (!product.value) return 0
  return (product.value.price / (1 - product.value.discountPercentage / 100)).toFixed(2)
})

const formattedPrice = computed(() => {
  return product.value ? `$${product.value.price.toFixed(2)}` : ''
})

const toFraction = (value) => {
  const whole = Math.floor(value)
  let eighths = Math.round((value - whole) * 8)
  if (eighths === 8) return `${whole + 1}`
  if (eighths === 0) return `${whole}`
  const gcd = (a, b) => (b ? gcd(b, a % b) : a)
  const g = gcd(eighths, 8)
  eighths /= g
  const den = 8 / g
  return whole > 0 ? `${whole} ${eighths}/${den}` : `${eighths}/${den}`
}

const measurements = computed(() => {
  if (!product.value?.dimensions) return ''
  const w = toFraction(product.value.dimensions.width)
  const h = toFraction(product.value.dimensions.height)
  return w + 'x' + h + ' "'
})

const colorOptions = [
  { name: 'Black', position: '0% 0%' },
  { name: 'Navy', position: '100% 0%' },
  { name: 'Brown', position: '0% 100%' },
  { name: 'Coral', position: '100% 100%' },
]

const selectedColor = ref(colorOptions[0].name)

const quantity = ref(1)

const cartQuantity = computed(() => {
  if (!product.value) return 0
  return cartStore.items
    .filter((item) => item.id === product.value.id)
    .reduce((sum, item) => sum + item.quantity, 0)
})

const decreaseQuantity = () => {
  if (quantity.value > 1) quantity.value--
}

const increaseQuantity = () => {
  if (!product.value) return
  if (quantity.value < product.value.stock) quantity.value++
}

const addToCart = () => {
  if (!product.value) return
  cartStore.addItem(product.value, quantity.value, selectedColor.value)
}

const toggleWishlist = () => {}

const totalReviews = computed(() => {
  return product.value?.reviews?.length || 0
})

const specs = computed(() => {
  if (!product.value) return []
  return [
    { label: 'SKU', value: product.value.sku },
    {
      label: 'CATEGORY',
      value: product.value.category.charAt(0).toUpperCase() + product.value.category.slice(1),
    },
    { label: 'BRAND', value: product.value.brand },
    { label: 'WEIGHT', value: `${product.value.weight} kg` },
  ]
})
</script>

<template>
  <div dir="ltr" class="flex min-h-screen flex-col bg-white font-primary text-neutral-07">
    <Header />

    <main class="flex-1 px-6 py-10 sm:px-10 lg:px-20">
      <div class="product-detail">
        <nav v-if="product" class="breadcrumb">
          <RouterLink to="/" class="breadcrumb-link">Home</RouterLink>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-link">Products</span>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">{{ product.title }}</span>
        </nav>

        <p v-if="isLoading" class="state-message">Loading product...</p>

        <p v-else-if="error" class="state-message state-error">{{ error }}</p>

        <div v-if="product" class="two-column">
          <ProductGallery
            :images="product.images"
            :title="product.title"
            :is-new="isNew"
            :discount-percentage="product.discountPercentage"
          />

          <div class="right-column">
            <div class="rating-section">
              <div class="stars">
                <Star
                  v-for="i in 5"
                  :key="i"
                  class="star"
                  :class="{ 'star-filled': i <= Math.round(product.rating) }"
                />
              </div>
              <span class="rating-value">{{ product.rating.toFixed(2) }}</span>
              <span class="reviews-count">{{ totalReviews }} Reviews</span>
            </div>

            <h1 class="product-title">{{ product.title }}</h1>

            <p class="product-description">{{ product.description }}</p>

            <div class="price-section">
              <span class="price-now">{{ formattedPrice }}</span>
              <span class="price-before">${{ originalPrice }}</span>
            </div>

            <hr class="divider" />

            <div class="section">
              <h3 class="section-title">Discount ends in</h3>
              <ProductCountdown :duration-ms="DISCOUNT_DURATION_MS" />
            </div>

            <hr class="divider" />

            <div class="section">
              <h3 class="section-title">Measurements</h3>
              <p class="measurement-value">{{ measurements }}</p>
            </div>

            <hr class="divider" />

            <div class="section">
              <div class="color-header">
                <h3 class="section-title">Choose color</h3>
                <button class="color-toggle" aria-label="Toggle colors">
                  <ChevronDown class="w-5 h-5" />
                </button>
              </div>
              <p class="color-name">{{ selectedColor }}</p>
              <div class="color-options">
                <button
                  v-for="color in colorOptions"
                  :key="color.name"
                  class="color-swatch"
                  :class="{ 'color-swatch-active': color.name === selectedColor }"
                  :style="{
                    backgroundImage: `url(${product.images[0]})`,
                    backgroundPosition: color.position,
                  }"
                  :aria-label="color.name"
                  @click="selectedColor = color.name"
                />
              </div>
            </div>

            <div class="cart-controls">
              <div class="quantity">
                <button class="qty-btn" aria-label="Decrease quantity" @click="decreaseQuantity">
                  <Minus class="w-4 h-4" />
                </button>
                <span class="qty-value">{{ quantity }}</span>
                <button class="qty-btn" aria-label="Increase quantity" @click="increaseQuantity">
                  <Plus class="w-4 h-4" />
                </button>
              </div>
              <button class="wishlist-btn" @click="toggleWishlist">
                <Heart class="w-5 h-5" />
                <span>wishlist</span>
              </button>
            </div>

            <button class="add-to-cart" @click="addToCart">
              <ShoppingCart class="w-5 h-5" />
              <span v-if="cartQuantity > 0">In cart: {{ cartQuantity }}</span>
              <span v-else>Add to Cart</span>
            </button>

            <hr class="divider" />

            <div class="specs">
              <div v-for="spec in specs" :key="spec.label" class="spec-row">
                <span class="spec-label">{{ spec.label }}</span>
                <span class="spec-value">{{ spec.value }}</span>
              </div>
            </div>
          </div>
        </div>

        <ProductTabs v-if="product" :product="product" />
      </div>
    </main>

    <Footer />
  </div>
</template>

<style scoped>
.product-detail {
  max-width: 1200px;
  margin: 0 auto;
}

.state-message {
  font-size: var(--font-size-body-5);
  color: var(--neutral-04);
  text-align: center;
  padding: 48px 0;
}

.state-error {
  color: #c53030;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: var(--font-size-body-6);
  color: var(--neutral-04);
  margin-bottom: 24px;
}

.breadcrumb-link {
  color: var(--neutral-04);
  text-decoration: none;
}

.breadcrumb-link:hover {
  color: var(--neutral-06);
}

.breadcrumb-sep {
  color: var(--neutral-03);
}

.breadcrumb-current {
  color: var(--neutral-06);
  font-weight: var(--font-weight-medium);
}

.two-column {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
}

.right-column {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.rating-section {
  display: flex;
  align-items: center;
  gap: 10px;
}

.stars {
  display: inline-flex;
  gap: 2px;
}

.star {
  width: 18px;
  height: 18px;
  fill: var(--neutral-03);
  color: var(--neutral-03);
}

.star-filled {
  fill: #f5b301;
  color: #f5b301;
}

.rating-value {
  color: var(--neutral-06);
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-body-6);
}

.reviews-count {
  color: var(--neutral-04);
  font-size: var(--font-size-body-6);
}

.product-title {
  font-size: var(--font-size-heading-5);
  font-weight: var(--font-weight-bold);
  color: var(--neutral-06);
  line-height: 1.2;
  margin: 0;
}

.product-description {
  font-size: var(--font-size-body-6);
  color: var(--neutral-04);
  line-height: 1.6;
  margin: 0;
}

.price-section {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.price-now {
  font-size: var(--font-size-heading-4);
  font-weight: var(--font-weight-bold);
  color: var(--neutral-06);
}

.price-before {
  font-size: var(--font-size-body-5);
  color: var(--neutral-04);
  text-decoration: line-through;
}

.divider {
  border: none;
  border-top: 1px solid var(--neutral-03);
  margin: 4px 0;
}

.section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.section-title {
  font-size: var(--font-size-body-5);
  font-weight: var(--font-weight-semibold);
  color: var(--neutral-06);
  margin: 0;
}

.measurement-value {
  font-size: var(--font-size-body-5);
  color: var(--neutral-05);
  margin: 0;
}

.color-header {
  display: flex;
  align-items: center;
  gap: 6px;
}

.color-toggle {
  background: none;
  border: none;
  color: var(--neutral-05);
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
}

.color-name {
  font-size: var(--font-size-body-5);
  font-weight: var(--font-weight-bold);
  color: var(--neutral-06);
  margin: 0;
}

.color-options {
  display: flex;
  gap: 12px;
}

.color-swatch {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid var(--neutral-03);
  background-size: 220%;
  background-repeat: no-repeat;
  cursor: pointer;
  padding: 0;
}

.color-swatch-active {
  border-color: var(--neutral-06);
  outline: 2px solid var(--neutral-06);
  outline-offset: 2px;
}

.cart-controls {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}

.quantity {
  display: flex;
  align-items: center;
  border: 1px solid var(--neutral-03);
  border-radius: 8px;
  overflow: hidden;
}

.qty-btn {
  background: none;
  border: none;
  padding: 12px;
  cursor: pointer;
  color: var(--neutral-05);
  display: flex;
  align-items: center;
}

.qty-btn:hover {
  background-color: var(--neutral-02);
}

.qty-value {
  min-width: 36px;
  text-align: center;
  font-size: var(--font-size-body-5);
  font-weight: var(--font-weight-medium);
  color: var(--neutral-06);
}

.wishlist-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: none;
  border: 1px solid var(--neutral-03);
  border-radius: 8px;
  font-size: var(--font-size-body-5);
  font-weight: var(--font-weight-medium);
  color: var(--neutral-06);
  cursor: pointer;
}

.wishlist-btn:hover {
  background-color: var(--neutral-02);
}

.add-to-cart {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  background-color: var(--neutral-06);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px;
  font-size: var(--font-size-body-5);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
}

.add-to-cart:hover {
  background-color: var(--neutral-07);
}

.specs {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.spec-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.spec-label {
  font-size: var(--font-size-body-7);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--neutral-04);
}

.spec-value {
  font-size: var(--font-size-body-6);
  font-weight: var(--font-weight-medium);
  color: var(--neutral-06);
  text-align: right;
}

@media (max-width: 900px) {
  .two-column {
    grid-template-columns: 1fr;
  }
}
</style>
