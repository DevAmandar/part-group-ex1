<script setup>
import NavLink from './NavLink.vue'
import { ShoppingCart, Heart } from 'lucide-vue-next'
</script>

<template>
  <header class="header">
    <div class="header-left">
      <NavLink to="/" class="nav-item">
        <span class="logo-text">Shop</span>
      </NavLink>
    </div>
    <div class="header-right">
      <ShoppingCart class="w-5 h-5" />
      <Heart class="w-5 h-5" />
    </div>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px clamp(16px, 8vw, 256px);
  border-bottom: 1px solid var(--neutral-03);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.nav-item {
  text-decoration: none;
  color: var(--neutral-05);
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 6px;
}

.logo {
  height: 40px;
  width: auto;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}
</style>
