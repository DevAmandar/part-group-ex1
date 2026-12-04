<script setup></script>

<template>
  <div class="home-view">
    <h2 class="home-title">Products</h2>
    <p class="home-description">Browse our collection of quality products</p>
    <a href="/products/1" class="home-link"> View Product Detail </a>
  </div>
</template>

<style scoped>
.home-view {
  padding: 64px clamp(16px, 8vw, 256px);
  text-align: center;
}

.home-title {
  font-size: var(--font-size-heading-5);
  font-weight: var(--font-weight-bold);
  color: var(--neutral-06);
  margin-bottom: 16px;
}

.home-description {
  font-size: var(--font-size-body-5);
  color: var(--neutral-04);
  margin-bottom: 32px;
}

.home-link {
  display: inline-block;
  background-color: var(--neutral-05);
  color: var(--neutral-01);
  padding: 14px 24px;
  font-size: var(--font-size-body-5);
  font-weight: var(--font-weight-medium);
  text-decoration: none;
  border-radius: 8px;
}

.home-link:hover {
  background-color: var(--neutral-06);
  color: var(--neutral-05);
}
</style>
