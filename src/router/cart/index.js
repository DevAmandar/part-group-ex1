import DefaultLayout from '@/layouts/DefaultLayout.vue'

const withCartShell = ({ name, ...route }) => ({
  ...route,
  component: DefaultLayout,
  children: [{ ...route, name, component: route.component }],
})

const cartRoutes = [
  {
    path: '/cart',
    name: 'cart',
    component: () => import('@/views/cart/CartView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/cart/checkout',
    name: 'cart-checkout',
    component: () => import('@/views/cart/CartCheckoutView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/cart/order-completed',
    name: 'cart-order-completed',
    component: () => import('@/views/cart/CartOrderCompletedView.vue'),
    meta: { requiresAuth: true },
  },
].map(withCartShell)

export default cartRoutes
