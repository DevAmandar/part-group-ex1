<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import {
  Star,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  ShoppingCart,
  RotateCcw,
  Truck,
  ShieldCheck,
} from 'lucide-vue-next'

const product = {
  id: 1,
  title: 'Essence Mascara Lash Princess',
  description:
    'The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.',
  category: 'beauty',
  price: 9.99,
  discountPercentage: 7.17,
  rating: 4.94,
  stock: 5,
  tags: ['beauty', 'mascara'],
  brand: 'Essence',
  sku: 'RCH45Q1A',
  weight: 2,
  dimensions: {
    width: 23.17,
    height: 14.43,
    depth: 28.01,
  },
  warrantyInformation: '1 month warranty',
  shippingInformation: 'Ships in 1 month',
  availabilityStatus: 'Low Stock',
  reviews: [
    {
      rating: 2,
      comment: 'Very unhappy with my purchase!',
      date: '2024-05-23T08:56:21.618Z',
      reviewerName: 'John Doe',
      reviewerEmail: 'john.doe@x.dummyjson.com',
    },
    {
      rating: 2,
      comment: 'Not as described!',
      date: '2024-05-23T08:56:21.618Z',
      reviewerName: 'Nolan Gonzalez',
      reviewerEmail: 'nolan.gonzalez@x.dummyjson.com',
    },
    {
      rating: 5,
      comment: 'Very satisfied!',
      date: '2024-05-23T08:56:21.618Z',
      reviewerName: 'Scarlett Wright',
      reviewerEmail: 'scarlett.wright@x.dummyjson.com',
    },
  ],
  returnPolicy: '30 days return policy',
  minimumOrderQuantity: 24,
  meta: {
    createdAt: '2024-05-23T08:56:21.618Z',
    updatedAt: '2024-05-23T08:56:21.618Z',
    barcode: '9164035109868',
  },
  images: [
    'https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp',
    'https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/2.webp',
    'https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/3.webp',
  ],
}

const currentImageIndex = ref(0)

const currentImage = computed(() => product.images[currentImageIndex.value])

const goPrevImage = () => {
  currentImageIndex.value =
    (currentImageIndex.value - 1 + product.images.length) % product.images.length
}

const goNextImage = () => {
  currentImageIndex.value = (currentImageIndex.value + 1) % product.images.length
}

const WEEKS_MS = 7 * 24 * 60 * 60 * 1000

const isNew = computed(() => {
  const createdAt = new Date(product.meta.createdAt).getTime()
  return Date.now() - createdAt < WEEKS_MS
})

const hasDiscount = computed(() => product.discountPercentage > 0)

const originalPrice = computed(() =>
  (product.price / (1 - product.discountPercentage / 100)).toFixed(2),
)

const formattedPrice = computed(() => `$${product.price.toFixed(2)}`)

const countdown = [
  { value: '02', label: 'days' },
  { value: '12', label: 'hours' },
  { value: '45', label: 'minutes' },
  { value: '05', label: 'seconds' },
]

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

const measurements = computed(
  () => `${toFraction(product.dimensions.width)}x${toFraction(product.dimensions.height)} "`,
)

const colorOptions = [
  { name: 'Black', position: '0% 0%' },
  { name: 'Navy', position: '100% 0%' },
  { name: 'Brown', position: '0% 100%' },
  { name: 'Coral', position: '100% 100%' },
]

const selectedColor = ref(colorOptions[0].name)

const quantity = ref(1)

const decreaseQuantity = () => {
  if (quantity.value > 1) quantity.value--
}

const increaseQuantity = () => {
  if (quantity.value < product.stock) quantity.value++
}

const addToCart = () => {}

const toggleWishlist = () => {}

const totalReviews = computed(() => product.reviews.length)

const activeTab = ref('additional-info')

const specs = computed(() => [
  { label: 'SKU', value: product.sku },
  {
    label: 'CATEGORY',
    value: product.category.charAt(0).toUpperCase() + product.category.slice(1),
  },
  { label: 'BRAND', value: product.brand },
  { label: 'WEIGHT', value: `${product.weight} kg` },
])
</script>

<template>
  <div class="product-detail">
    <nav class="breadcrumb">
      <RouterLink to="/" class="breadcrumb-link">Home</RouterLink>
      <span class="breadcrumb-sep">/</span>
      <span class="breadcrumb-link">Products</span>
      <span class="breadcrumb-sep">/</span>
      <span class="breadcrumb-current">{{ product.title }}</span>
    </nav>

    <div class="two-column">
      <div class="left-column">
        <div class="main-image-wrapper">
          <div class="badge-stack">
            <span v-if="isNew" class="badge badge-new">New</span>
            <span v-if="hasDiscount" class="badge badge-discount">
              -{{ product.discountPercentage.toFixed(2) }}%
            </span>
          </div>

          <img :src="currentImage" :alt="product.title" class="main-image" />

          <button class="nav-arrow prev" aria-label="Previous image" @click="goPrevImage">
            <ArrowLeft class="w-5 h-5" />
          </button>
          <button class="nav-arrow next" aria-label="Next image" @click="goNextImage">
            <ArrowRight class="w-5 h-5" />
          </button>
        </div>

        <div class="thumbnail-list">
          <button
            v-for="(img, idx) in product.images"
            :key="idx"
            class="thumbnail"
            :class="{ 'thumbnail-active': idx === currentImageIndex }"
            @click="currentImageIndex = idx"
          >
            <img :src="img" :alt="`${product.title} ${idx + 1}`" />
          </button>
        </div>
      </div>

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
          <div class="countdown">
            <div v-for="part in countdown" :key="part.label" class="countdown-box">
              <span class="countdown-value">{{ part.value }}</span>
              <span class="countdown-label">{{ part.label }}</span>
            </div>
          </div>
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
          <span>Add to Cart</span>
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

    <div class="tabs-section">
      <div class="tab-bar">
        <button
          class="tab"
          :class="{ 'tab-active': activeTab === 'additional-info' }"
          @click="activeTab = 'additional-info'"
        >
          Additional info
        </button>
        <button
          class="tab"
          :class="{ 'tab-active': activeTab === 'questions' }"
          @click="activeTab = 'questions'"
        >
          Questions
        </button>
        <button
          class="tab"
          :class="{ 'tab-active': activeTab === 'reviews' }"
          @click="activeTab = 'reviews'"
        >
          Reviews
        </button>
      </div>

      <div v-if="activeTab === 'additional-info'" class="tab-content">
        <div class="info-grid">
          <div class="info-item">
            <ShieldCheck class="w-5 h-5 info-icon" />
            <div>
              <p class="info-label">Warranty</p>
              <p class="info-value">{{ product.warrantyInformation }}</p>
            </div>
          </div>
          <div class="info-item">
            <Truck class="w-5 h-5 info-icon" />
            <div>
              <p class="info-label">Shipping</p>
              <p class="info-value">{{ product.shippingInformation }}</p>
            </div>
          </div>
          <div class="info-item">
            <RotateCcw class="w-5 h-5 info-icon" />
            <div>
              <p class="info-label">Return policy</p>
              <p class="info-value">{{ product.returnPolicy }}</p>
            </div>
          </div>
          <div class="info-item">
            <ChevronRight class="w-5 h-5 info-icon" />
            <div>
              <p class="info-label">Availability</p>
              <p class="info-value">{{ product.availabilityStatus }}</p>
            </div>
          </div>
        </div>
      </div>

      <div v-else-if="activeTab === 'questions'" class="tab-content">
        <p class="tab-placeholder">No questions yet. Be the first to ask about this product.</p>
      </div>

      <div v-else class="tab-content">
        <div v-for="(review, idx) in product.reviews" :key="idx" class="review">
          <div class="review-header">
            <span class="review-author">{{ review.reviewerName }}</span>
            <div class="stars">
              <Star
                v-for="i in 5"
                :key="i"
                class="star star-sm"
                :class="{ 'star-filled': i <= review.rating }"
              />
            </div>
          </div>
          <p class="review-comment">{{ review.comment }}</p>
          <span class="review-date">{{ new Date(review.date).toLocaleDateString() }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-detail {
  max-width: 1200px;
  margin: 0 auto;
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

.left-column {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.main-image-wrapper {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  background-color: var(--neutral-02);
}

.main-image {
  width: 100%;
  aspect-ratio: 9 / 16;
  object-fit: cover;
  display: block;
}

.badge-stack {
  position: absolute;
  top: 16px;
  left: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 2;
}

.badge {
  padding: 4px 12px;
  border-radius: 6px;
  font-size: var(--font-size-body-7);
  font-weight: var(--font-weight-semibold);
  color: #fff;
  width: fit-content;
}

.badge-new {
  background-color: var(--neutral-06);
}

.badge-discount {
  background-color: #38a169;
}

.nav-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: none;
  background-color: rgba(255, 255, 255, 0.85);
  color: var(--neutral-06);
  cursor: pointer;
  z-index: 2;
}

.nav-arrow:hover {
  background-color: #fff;
}

.nav-arrow.prev {
  left: 16px;
}

.nav-arrow.next {
  right: 16px;
}

.thumbnail-list {
  display: flex;
  gap: 12px;
}

.thumbnail {
  padding: 0;
  width: 80px;
  height: 100px;
  border-radius: 8px;
  border: 2px solid transparent;
  overflow: hidden;
  cursor: pointer;
  background: none;
}

.thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.thumbnail-active {
  border-color: var(--neutral-06);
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

.star-sm {
  width: 14px;
  height: 14px;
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

.countdown {
  display: flex;
  gap: 16px;
}

.countdown-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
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

.tabs-section {
  margin-top: 56px;
}

.tab-bar {
  display: flex;
  gap: 28px;
  border-bottom: 1px solid var(--neutral-03);
}

.tab {
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  margin-bottom: -1px;
  padding: 12px 0;
  font-size: var(--font-size-body-5);
  font-weight: var(--font-weight-medium);
  color: var(--neutral-04);
  cursor: pointer;
}

.tab-active {
  color: var(--neutral-06);
  border-bottom-color: var(--neutral-06);
}

.tab-content {
  padding: 24px 0;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 24px;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.info-icon {
  color: var(--neutral-05);
  flex-shrink: 0;
}

.info-label {
  font-size: var(--font-size-body-7);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--neutral-04);
  margin: 0 0 4px;
}

.info-value {
  font-size: var(--font-size-body-6);
  color: var(--neutral-06);
  margin: 0;
}

.tab-placeholder {
  color: var(--neutral-04);
  font-size: var(--font-size-body-5);
}

.review {
  padding: 16px 0;
  border-bottom: 1px solid var(--neutral-02);
}

.review-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.review-author {
  font-size: var(--font-size-body-5);
  font-weight: var(--font-weight-semibold);
  color: var(--neutral-06);
}

.review-comment {
  font-size: var(--font-size-body-6);
  color: var(--neutral-05);
  line-height: 1.6;
  margin: 0 0 8px;
}

.review-date {
  font-size: var(--font-size-body-7);
  color: var(--neutral-04);
}

@media (max-width: 900px) {
  .two-column {
    grid-template-columns: 1fr;
  }
}
</style>
