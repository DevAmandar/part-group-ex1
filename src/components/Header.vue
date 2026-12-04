<script setup>
import searchIcon from '@/assets/icons/search 02.svg'
import accountIcon from '@/assets/icons/user-circle.svg'
import cartIcon from '@/assets/icons/Cart Button.svg'

const navigationItems = [
  { label: 'Home', href: '/', isCurrent: false },
  { label: 'Shop', href: '/shop', isCurrent: true },
  { label: 'Product', href: '/product', isCurrent: false },
  { label: 'Contact Us', href: '/contact', isCurrent: false },
]
</script>

<template>
  <header class="flex w-full items-center justify-between px-6 py-4 sm:px-10 lg:px-20">
    <a href="/" class="shrink-0 text-xl font-semibold text-black" aria-label="3legant home">
      3legant.
    </a>

    <nav aria-label="Main navigation">
      <ul class="flex items-center gap-4 sm:gap-8">
        <li v-for="item in navigationItems" :key="item.label">
          <a
            :href="item.href"
            class="text-body-7 font-semibold transition-colors"
            :class="item.isCurrent ? 'text-neutral-07' : 'text-neutral-04 hover:text-neutral-07'"
            :aria-current="item.isCurrent ? 'page' : undefined"
          >
            {{ item.label }}
          </a>
        </li>
      </ul>
    </nav>

    <div class="flex shrink-0 items-center gap-3 sm:gap-4">
      <button type="button" class="flex size-6 items-center justify-center" aria-label="Search">
        <img :src="searchIcon" alt="" class="size-6" />
      </button>
      <button type="button" class="flex size-6 items-center justify-center" aria-label="Account">
        <img :src="accountIcon" alt="" class="size-6" />
      </button>
      <button type="button" class="flex h-7 w-[50px] items-center" aria-label="Shopping cart, 2 items">
        <img :src="cartIcon" alt="" class="h-7 w-[50px]" />
      </button>
    </div>
  </header>
</template>
