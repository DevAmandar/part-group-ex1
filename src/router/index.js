import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

import ProductDetailView from '@/views/ProductDetailView.vue'
import HomeView from '@/views/HomeView.vue'

// App shell: wraps page content in the shared site Header/Footer.
// Pages render inside <RouterView /> of src/layouts/DefaultLayout.vue.
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import ShopPage from '@/components/ShopPage.vue'
import cartRoutes from '@/router/cart'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/signin',
      name: 'sign-in',
      component: () => import('@/views/SignIn.vue'),
      meta: { guestOnly: true },
    },
    {
      path: '/signup',
      name: 'sign-up',
      component: () => import('@/views/SignUp.vue'),
      meta: { guestOnly: true },
    },
    // The layout provides Header/Footer around the page; ShopPage owns product
    // fetching, filtering, and product cards.
    {
      path: '/shop',
      component: DefaultLayout,
      children: [
        {
          path: '',
          name: 'shop',
          component: ShopPage,
          meta: { requiresAuth: true },
        },
      ],
    },
    // Root route sends visitors to the main shop experience.
    {
      path: '/',
      redirect: '/shop',
    },
    {
      path: '/products/:id',
      component: DefaultLayout,
      children: [
        {
          path: '',
          name: 'product-detail',
          component: ProductDetailView,
          meta: { requiresAuth: true },
        },
      ],
    },
    ...cartRoutes,
  ],
})

// Route access is derived from persisted Pinia auth state. Guest-only pages
// redirect authenticated users to shop; protected pages retain their target
// URL so sign-in can send the user back after successful authentication.
router.beforeEach((to) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return {
      name: 'sign-in',
      query: { redirect: to.fullPath },
    }
  }

  if (to.meta.guestOnly && authStore.isAuthenticated) {
    return { name: 'shop' }
  }
})

export default router
