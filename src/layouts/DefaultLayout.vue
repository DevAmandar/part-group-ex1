<script setup>
// DefaultLayout is the shared "app shell" for main application routes.
//
// Responsibilities (and boundaries):
// - Render site-wide chrome (Header + Footer) around the active page.
// - Render the matched child route through <RouterView />.
// It intentionally owns no page data or business logic: views fetch their own
// data and components stay presentational/reusable.
import { RouterView } from 'vue-router'

import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
</script>

<template>
  <!-- min-h-screen keeps the footer pinned to the viewport bottom on short pages. -->
  <div class="min-h-screen flex flex-col">
    <Header />

    <!-- flex-1 expands the page area between Header and Footer. -->
    <main class="flex-1">
      <RouterView />
    </main>

    <Footer />
  </div>
</template>
