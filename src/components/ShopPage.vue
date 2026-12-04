<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

import api from '@/services/api'
import shopHeroImage from '@/assets/Paste Image.png'

const PRODUCTS_PER_PAGE = 9

const priceRanges = [
  'All Price',
  '$0.00 - 99.99',
  '$100.00 - 199.99',
  '$200.00 - 299.99',
  '$300.00 - 399.99',
  '$400.00+',
]

// Product records come from DummyJSON; the API's `price`, `discountPercentage`,
// `rating`, `reviews`, `thumbnail`, and `images` fields power the product cards.
const products = ref([])
const totalProducts = ref(0)
const isLoading = ref(false)
const isLoadingMore = ref(false)
const loadError = ref('')
const loadMoreError = ref('')
const isMobileFiltersOpen = ref(false)
const selectedSort = ref('featured')
const selectedCategory = ref('All Categories')
const selectedPrice = ref('All Price')
const selectedLayout = ref('grid-3')
const canLoadMore = computed(() => products.value.length < totalProducts.value)

const categories = computed(() => [
  'All Categories',
  ...new Set(products.value.map((product) => product.category).filter(Boolean)),
])

const layouts = [
  { id: 'grid-3', label: 'Three columns', columns: 3, icon: 'grid-3' },
  { id: 'grid-2', label: 'Two columns', columns: 2, icon: 'grid-2' },
  { id: 'masonry', label: 'Masonry layout', columns: 2, icon: 'masonry' },
  { id: 'list', label: 'List view', columns: 1, icon: 'list' },
]

const visibleProducts = computed(() => {
  const categoryFiltered =
    selectedCategory.value === 'All Categories'
      ? products.value
      : products.value.filter((product) => product.category === selectedCategory.value)

  const priceFiltered =
    selectedPrice.value === 'All Price'
      ? categoryFiltered
      : categoryFiltered.filter((product) => {
          const [minValue, maxValue] = selectedPrice.value.replace(/[$,]/g, '').split(' - ')
          const min = Number(minValue.replace('+', ''))
          const max = maxValue ? Number(maxValue) : Number.POSITIVE_INFINITY
          return product.price >= min && product.price <= max
        })

  const sortedProducts = [...priceFiltered]

  if (selectedSort.value === 'price-asc') {
    return sortedProducts.sort((a, b) => getDiscountedPrice(a) - getDiscountedPrice(b))
  }

  if (selectedSort.value === 'price-desc') {
    return sortedProducts.sort((a, b) => getDiscountedPrice(b) - getDiscountedPrice(a))
  }

  if (selectedSort.value === 'rating') {
    return sortedProducts.sort((a, b) => b.rating - a.rating)
  }

  return sortedProducts
})

// DummyJSON returns the undiscounted price, so calculate the current price here.
function getDiscountedPrice(product) {
  return product.price * (1 - (product.discountPercentage || 0) / 100)
}

function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value)
}

async function loadProducts(append = false) {
  if (isLoading.value || isLoadingMore.value || (append && !canLoadMore.value)) return

  if (append) {
    isLoadingMore.value = true
    loadMoreError.value = ''
  } else {
    isLoading.value = true
    loadError.value = ''
  }

  try {
    const { data } = await api.get('/products', {
      params: {
        limit: PRODUCTS_PER_PAGE,
        skip: products.value.length,
      },
    })

    products.value = append ? [...products.value, ...data.products] : data.products
    totalProducts.value = data.total
  } catch (error) {
    if (append) {
      loadMoreError.value = 'More products could not be loaded. Please try again.'
    } else {
      loadError.value = 'Products could not be loaded. Please try again.'
    }
    console.error('Failed to load products:', error)
  } finally {
    if (append) {
      isLoadingMore.value = false
    } else {
      isLoading.value = false
    }
  }
}

onMounted(loadProducts)

const productGridClass = computed(() => {
  const layout = layouts.find(({ id }) => id === selectedLayout.value)
  const columnsClass = {
    1: 'grid-cols-1',
    2: 'grid-cols-2',
    3: 'grid-cols-2 xl:grid-cols-3',
  }[layout.columns]

  return `${columnsClass} ${selectedLayout.value === 'list' ? 'gap-4' : 'gap-4 sm:gap-6'}`
})
</script>

<template>
  <header
    class="relative flex h-[240px] w-full items-center justify-center overflow-hidden sm:h-[300px] lg:h-[392px]"
  >
    <img
      :src="shopHeroImage"
      alt=""
      class="absolute inset-0 size-full object-cover object-center"
    />
    <div class="absolute inset-0 bg-white/15" aria-hidden="true" />
    <div class="relative z-10 mx-auto flex flex-col items-center px-6 text-center">
      <nav aria-label="Breadcrumb" class="mb-5 flex items-center gap-3 text-sm text-neutral-04">
        <a href="#" class="hover:text-neutral-07">Home</a>
        <span aria-hidden="true">›</span>
        <span class="text-neutral-07" aria-current="page">Shop</span>
      </nav>
      <h1 class="font-primary text-heading-4 font-medium text-neutral-07 sm:text-5xl lg:text-heading-3">
        Shop Page
      </h1>
    </div>
  </header>

  <main class="w-full px-8 py-10 sm:px-10 lg:px-[160px]">
    <div class="mb-6 flex items-center justify-between lg:hidden">
      <button
        type="button"
        class="flex items-center gap-3 text-body-2 font-semibold text-neutral-07"
        aria-controls="mobile-filters"
        :aria-expanded="isMobileFiltersOpen"
        @click="isMobileFiltersOpen = !isMobileFiltersOpen"
      >
        <svg
          aria-hidden="true"
          class="h-[18px] w-[20px] shrink-0"
          width="20"
          height="18"
          viewBox="0 0 20 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0.75 3.75H3.75M3.75 3.75C3.75 5.40685 5.09315 6.75 6.75 6.75C8.40685 6.75 9.75 5.40685 9.75 3.75C9.75 2.09315 8.40685 0.75 6.75 0.75C5.09315 0.75 3.75 2.09315 3.75 3.75ZM0.75 13.75H6.75M15.75 13.75H18.75M15.75 13.75C15.75 15.4069 14.4069 16.75 12.75 16.75C11.0931 16.75 9.75 15.4069 9.75 13.75C9.75 12.0931 11.0931 10.75 12.75 10.75C14.4069 10.75 15.75 12.0931 15.75 13.75ZM12.75 3.75H18.75"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </svg>
        Filter
      </button>

      <div
        class="flex h-10 w-[92px] shrink-0 border border-neutral-03"
        role="group"
        aria-label="Product layout"
      >
        <button
          type="button"
          class="flex h-full w-[46px] items-center justify-center transition-colors"
          :class="selectedLayout === 'list' ? 'text-neutral-04' : 'bg-neutral-02 text-neutral-07'"
          aria-label="Grid view"
          :aria-pressed="selectedLayout !== 'list'"
          @click="selectedLayout = 'grid-2'"
        >
          <svg class="size-[22px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="2.5" y="2.5" width="8" height="8" rx="1.5" />
            <rect x="13.5" y="2.5" width="8" height="8" rx="1.5" />
            <rect x="2.5" y="13.5" width="8" height="8" rx="1.5" />
            <rect x="13.5" y="13.5" width="8" height="8" rx="1.5" />
          </svg>
        </button>
        <button
          type="button"
          class="flex h-full w-[46px] items-center justify-center border-l border-neutral-03 transition-colors"
          :class="selectedLayout === 'list' ? 'bg-neutral-02 text-neutral-07' : 'text-neutral-04'"
          aria-label="List view"
          :aria-pressed="selectedLayout === 'list'"
          @click="selectedLayout = 'list'"
        >
          <svg class="size-[22px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="2.5" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="4" width="7.5" height="2" rx="1" />
            <rect x="14" y="7.5" width="7.5" height="2" rx="1" />
            <rect x="2.5" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="15" width="7.5" height="2" rx="1" />
            <rect x="14" y="18.5" width="7.5" height="2" rx="1" />
          </svg>
        </button>
      </div>
    </div>

    <div
      v-if="isMobileFiltersOpen"
      id="mobile-filters"
      class="mb-8 border-y border-neutral-03 py-6 lg:hidden"
    >
      <div class="grid gap-8 sm:grid-cols-2 sm:gap-10">
        <section aria-labelledby="mobile-categories-heading">
          <h3 id="mobile-categories-heading" class="mb-4 text-body-2 font-semibold text-neutral-07">
            CATEGORIES
          </h3>
          <ul class="flex flex-col gap-3">
            <li v-for="category in categories" :key="category">
              <button
                type="button"
                class="text-left text-sm font-semibold transition-colors"
                :class="
                  selectedCategory === category
                    ? 'text-neutral-07'
                    : 'text-neutral-04 hover:text-neutral-07'
                "
                :aria-pressed="selectedCategory === category"
                @click="selectedCategory = category"
              >
                {{ category }}
              </button>
            </li>
          </ul>
        </section>

        <section aria-labelledby="mobile-price-heading">
          <h3 id="mobile-price-heading" class="mb-4 text-body-2 font-semibold text-neutral-07">
            PRICE
          </h3>
          <ul class="flex flex-col gap-3">
            <li v-for="price in priceRanges" :key="price">
              <button
                type="button"
                class="text-left text-sm font-semibold transition-colors"
                :class="
                  selectedPrice === price
                    ? 'text-neutral-07'
                    : 'text-neutral-04 hover:text-neutral-07'
                "
                :aria-pressed="selectedPrice === price"
                @click="selectedPrice = price"
              >
                {{ price }}
              </button>
            </li>
          </ul>
        </section>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-10 lg:grid-cols-[262px_minmax(0,1fr)] lg:gap-16">
      <aside aria-label="Shop filters" class="hidden flex-col gap-8 lg:flex">
        <div class="flex items-center gap-3 text-neutral-07">
          <svg
            aria-hidden="true"
            class="h-[18px] w-[20px] shrink-0"
            width="20"
            height="18"
            viewBox="0 0 20 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0.75 3.75H3.75M3.75 3.75C3.75 5.40685 5.09315 6.75 6.75 6.75C8.40685 6.75 9.75 5.40685 9.75 3.75C9.75 2.09315 8.40685 0.75 6.75 0.75C5.09315 0.75 3.75 2.09315 3.75 3.75ZM0.75 13.75H6.75M15.75 13.75H18.75M15.75 13.75C15.75 15.4069 14.4069 16.75 12.75 16.75C11.0931 16.75 9.75 15.4069 9.75 13.75C9.75 12.0931 11.0931 10.75 12.75 10.75C14.4069 10.75 15.75 12.0931 15.75 13.75ZM12.75 3.75H18.75"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
          <h2 class="text-body-2 font-semibold">Filter</h2>
        </div>

        <section aria-labelledby="categories-heading" class="border-b border-neutral-03 pb-8">
          <h3 id="categories-heading" class="mb-4 text-body-2 font-semibold text-neutral-07">
            CATEGORIES
          </h3>
          <ul class="flex flex-col gap-3">
            <li v-for="category in categories" :key="category">
              <button
                type="button"
                class="text-left text-sm font-semibold transition-colors"
                :class="
                  selectedCategory === category
                    ? 'text-neutral-07'
                    : 'text-neutral-04 hover:text-neutral-07'
                "
                :aria-pressed="selectedCategory === category"
                @click="selectedCategory = category"
              >
                {{ category }}
              </button>
            </li>
          </ul>
        </section>

        <section aria-labelledby="price-heading">
          <h3 id="price-heading" class="mb-4 text-body-2 font-semibold text-neutral-07">PRICE</h3>
          <ul class="flex flex-col gap-3">
            <li v-for="price in priceRanges" :key="price">
              <button
                type="button"
                class="text-left text-sm font-semibold transition-colors"
                :class="
                  selectedPrice === price
                    ? 'text-neutral-07'
                    : 'text-neutral-04 hover:text-neutral-07'
                "
                :aria-pressed="selectedPrice === price"
                @click="selectedPrice = price"
              >
                {{ price }}
              </button>
            </li>
          </ul>
        </section>
      </aside>

      <section aria-labelledby="shop-heading" class="min-w-0">
        <div class="flex items-center justify-between gap-4">
          <h2
            id="shop-heading"
            class="min-w-0 truncate text-heading-7 font-semibold text-black sm:text-body-1"
          >
            {{ selectedCategory === 'All Categories' ? 'All Products' : selectedCategory }}
          </h2>

          <div class="flex shrink-0 items-center gap-4">
            <div class="lg:hidden">
              <label for="mobile-sort" class="sr-only">Sort by</label>
              <select
                id="mobile-sort"
                v-model="selectedSort"
                class="h-10 w-[132px] border border-neutral-03 bg-white px-2 text-body-7 font-semibold text-neutral-07"
              >
                <option value="featured">Sort by</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="rating">Top rated</option>
              </select>
            </div>

            <div class="hidden items-center gap-4 lg:flex">
              <span class="shrink-0 text-body-2 font-semibold text-neutral-07">
                Sort by
              </span>
            <div
              class="flex h-10 w-[184px] shrink-0 border border-neutral-03"
              role="group"
              aria-label="Product layout"
            >
              <button
                v-for="(layout, index) in layouts"
                :key="layout.id"
                type="button"
                class="flex h-full w-[46px] shrink-0 items-center justify-center transition-colors"
                :class="[
                  selectedLayout === layout.id
                    ? 'bg-neutral-02 text-neutral-07'
                    : 'bg-white text-neutral-04 hover:text-neutral-07',
                  index < layouts.length - 1 ? 'border-r border-neutral-03' : '',
                ]"
                :aria-label="layout.label"
                :aria-pressed="selectedLayout === layout.id"
                @click="selectedLayout = layout.id"
              >
                <svg
                  v-if="layout.icon === 'grid-3'"
                  class="size-[22px]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="2.5" width="5" height="5" rx="1" />
                  <rect x="9.5" y="2.5" width="5" height="5" rx="1" />
                  <rect x="16.5" y="2.5" width="5" height="5" rx="1" />
                  <rect x="2.5" y="9.5" width="5" height="5" rx="1" />
                  <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
                  <rect x="16.5" y="9.5" width="5" height="5" rx="1" />
                  <rect x="2.5" y="16.5" width="5" height="5" rx="1" />
                  <rect x="9.5" y="16.5" width="5" height="5" rx="1" />
                  <rect x="16.5" y="16.5" width="5" height="5" rx="1" />
                </svg>
                <svg
                  v-else-if="layout.icon === 'grid-2'"
                  class="size-[22px]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="2.5" width="8" height="8" rx="1.5" />
                  <rect x="13.5" y="2.5" width="8" height="8" rx="1.5" />
                  <rect x="2.5" y="13.5" width="8" height="8" rx="1.5" />
                  <rect x="13.5" y="13.5" width="8" height="8" rx="1.5" />
                </svg>
                <svg
                  v-else-if="layout.icon === 'masonry'"
                  class="size-[22px]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="2.5" width="8" height="12" rx="1.5" />
                  <rect x="13.5" y="2.5" width="8" height="8" rx="1.5" />
                  <rect x="13.5" y="13.5" width="8" height="8" rx="1.5" />
                  <rect x="2.5" y="17.5" width="8" height="4" rx="1.5" />
                </svg>
                <svg
                  v-else
                  class="size-[22px]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="4" width="7.5" height="2" rx="1" />
                  <rect x="14" y="7.5" width="7.5" height="2" rx="1" />
                  <rect x="2.5" y="14" width="7" height="7" rx="1.5" />
                  <rect x="14" y="15" width="7.5" height="2" rx="1" />
                  <rect x="14" y="18.5" width="7.5" height="2" rx="1" />
                </svg>
              </button>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-8 flex items-center justify-between border-b border-neutral-03 pb-4">
          <p class="text-sm text-neutral-04">
            {{ isLoading ? 'Loading products…' : `${visibleProducts.length} products` }}
          </p>
        </div>

        <div v-if="isLoading" class="mt-8 py-12 text-center text-neutral-04" role="status">
          Loading products…
        </div>
        <div v-else-if="loadError" class="mt-8 py-12 text-center text-red-700" role="alert">
          {{ loadError }}
          <button type="button" class="ml-2 underline" @click="loadProducts">Try again</button>
        </div>
        <!-- Product card: API thumbnail, discount, rating/reviews, and computed sale price. -->
        <div v-else-if="visibleProducts.length" class="mt-8 grid" :class="productGridClass">
          <article v-for="product in visibleProducts" :key="product.id" class="min-w-0">
            <!-- Keep the complete card as one semantic link to its product route. -->
            <RouterLink
              :to="{ name: 'product-detail', params: { id: product.id } }"
              class="block min-w-0 text-inherit no-underline"
              :class="selectedLayout === 'list' ? 'flex items-start gap-3 sm:gap-5' : ''"
            >
              <div
                class="relative min-h-48 overflow-hidden rounded-lg bg-neutral-02 sm:min-h-72"
                :class="selectedLayout === 'list' ? 'min-h-32 w-28 shrink-0 sm:w-40' : ''"
              >
                <img
                  :src="product.thumbnail"
                  :alt="product.title"
                  class="size-full min-h-48 object-cover sm:min-h-72"
                  :class="selectedLayout === 'list' ? 'min-h-32' : ''"
                  loading="lazy"
                />
                <span
                  v-if="product.discountPercentage"
                  class="absolute left-2 top-2 rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-neutral-07 sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-xs"
                >
                  -{{ Math.round(product.discountPercentage) }}%
                </span>
              </div>
              <div class="mt-3 min-w-0" :class="selectedLayout === 'list' ? 'mt-0' : ''">
              <h2 class="line-clamp-2 text-sm font-medium text-neutral-07 sm:line-clamp-1 sm:text-base">
                  {{ product.title }}
                </h2>

                <div
                  class="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1"
                  :aria-label="`${product.rating} out of 5 stars`"
                >
                  <span class="flex items-center gap-0.5" aria-hidden="true">
                    <svg
                      v-for="star in 5"
                      :key="star"
                      class="size-3 sm:size-3.5"
                      viewBox="0 0 16 16"
                      :class="star <= Math.round(product.rating) ? 'text-neutral-05' : 'text-neutral-03'"
                      fill="currentColor"
                    >
                      <path
                        d="M8 1.2 10.1 5.45l4.69.68-3.4 3.31.8 4.67L8 11.9l-4.19 2.21.8-4.67-3.4-3.31 4.69-.68L8 1.2Z"
                      />
                    </svg>
                  </span>
                  <span class="text-xs text-neutral-04">{{ product.rating.toFixed(1) }}</span>
                  <span v-if="product.reviews?.length" class="text-xs text-neutral-04">
                    ({{ product.reviews.length }} reviews)
                  </span>
                </div>

              <div class="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span class="font-semibold text-neutral-07">
                  {{ formatPrice(getDiscountedPrice(product)) }}
                </span>
                <del
                  v-if="product.discountPercentage"
                  class="text-sm text-neutral-04"
                >
                  {{ formatPrice(product.price) }}
                </del>
              </div>
              </div>
            </RouterLink>
          </article>
        </div>
        <div
          v-else-if="!isLoading && !loadError"
          class="mt-8 rounded-lg bg-neutral-02 px-6 py-12 text-center text-neutral-04"
        >
          No products match the selected filters.
        </div>

        <div v-if="canLoadMore && !isLoading" class="mt-10 flex flex-col items-center gap-3">
          <p v-if="loadMoreError" class="text-sm text-red-700" role="alert">
            {{ loadMoreError }}
          </p>
          <button
            type="button"
            class="border-2 rounded-3xl border-neutral-07 bg-transparent px-[30px] py-[10px] text-body-6 font-semibold text-neutral-07 transition-colors hover:bg-neutral-07 hover:text-white disabled:cursor-wait disabled:opacity-60"
            :disabled="isLoadingMore"
            @click="loadProducts(true)"
          >
            {{ isLoadingMore ? 'Loading…' : loadMoreError ? 'Try again' : 'Show more' }}
          </button>
        </div>
      </section>
    </div>
  </main>
</template>
