const cartRoutes = [
  {
    path: '/cart',
    name: 'cart',
    component: () => import('@/views/cart/CartView.vue'),
  },
  {
    path: '/cart/checkout',
    name: 'cart-checkout',
    component: () => import('@/views/cart/CartCheckoutView.vue'),
  },
  {
    path: '/cart/order-completed',
    name: 'cart-order-completed',
    component: () => import('@/views/cart/CartOrderCompletedView.vue'),
  },
]

export default cartRoutes
