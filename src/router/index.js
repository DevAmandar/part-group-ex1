import { createRouter, createWebHistory } from 'vue-router'

import ProductDetailView from '@/views/ProductDetailView.vue'
import HomeView from '@/views/HomeView.vue'

// App shell: wraps page content in the shared site Header/Footer.
// Pages render inside <RouterView /> of src/layouts/DefaultLayout.vue.
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import ShopPage from '@/components/ShopPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/signin',
      name: 'sign-in',
      component: () => import('@/views/SignIn.vue'),
      meta: { guest: true },
    },
    {
      path: '/signup',
      name: 'sign-up',
      component: () => import('@/views/SignUp.vue'),
      meta: { guest: true },
    },
    // Public shop route. The layout provides Header/Footer around the page;
    // ShopPage owns product fetching, filtering, and product cards.
    {
      path: '/shop',
      component: DefaultLayout,
      children: [
        {
          path: '',
          name: 'shop',
          component: ShopPage,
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
      name: 'product-detail',
      component: ProductDetailView,
    },
  ],
})

export default router
