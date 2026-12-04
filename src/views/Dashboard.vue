<template>
  <div class="min-h-screen bg-neutral-02 font-primary">
    <header class="bg-neutral-01 border-b border-neutral-03 px-6 py-4 flex items-center justify-between">
      <h1 class="text-heading-4 font-medium text-neutral-07">Dashboard</h1>
      <div class="flex items-center gap-4">
        <div v-if="user" class="flex items-center gap-3">
          <img :src="user.image" :alt="user.firstName" class="w-8 h-8 rounded-full" />
          <span class="text-body-5 text-neutral-07">{{ user.firstName }} {{ user.lastName }}</span>
        </div>
        <button @click="logout" class="px-4 py-2 bg-neutral-07 text-neutral-01 rounded-lg hover:opacity-90 transition-opacity">
          Logout
        </button>
      </div>
    </header>
    <main class="p-6">
      <div class="max-w-3xl mx-auto space-y-6">
        <div class="bg-neutral-01 rounded-xl p-6 shadow-sm">
          <h2 class="text-heading-5 font-medium text-neutral-07 mb-4">Welcome back, {{ user?.firstName }}</h2>
          <p class="text-body-5 text-neutral-04">You are now logged in via dummyjson.com API.</p>
        </div>

        <div class="bg-neutral-01 rounded-xl p-6 shadow-sm">
          <h3 class="text-body-5 font-medium text-neutral-07 mb-4">User Profile</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-body-5">
            <div>
              <span class="text-neutral-04">Username:</span>
              <span class="ml-2 text-neutral-07 font-medium">{{ user?.username }}</span>
            </div>
            <div>
              <span class="text-neutral-04">Email:</span>
              <span class="ml-2 text-neutral-07 font-medium">{{ user?.email }}</span>
            </div>
            <div>
              <span class="text-neutral-04">Name:</span>
              <span class="ml-2 text-neutral-07 font-medium">{{ user?.firstName }} {{ user?.lastName }}</span>
            </div>
            <div>
              <span class="text-neutral-04">Gender:</span>
              <span class="ml-2 text-neutral-07 font-medium capitalize">{{ user?.gender }}</span>
            </div>
            <div v-if="user?.age">
              <span class="text-neutral-04">Age:</span>
              <span class="ml-2 text-neutral-07 font-medium">{{ user.age }}</span>
            </div>
            <div v-if="user?.phone">
              <span class="text-neutral-04">Phone:</span>
              <span class="ml-2 text-neutral-07 font-medium">{{ user.phone }}</span>
            </div>
          </div>
        </div>

        <div class="bg-neutral-01 rounded-xl p-6 shadow-sm">
          <h3 class="text-body-5 font-medium text-neutral-07 mb-4">API Token (JWT)</h3>
          <div class="bg-neutral-02 rounded-lg p-4 overflow-x-auto">
            <code class="text-body-6 text-neutral-05 break-all">{{ tokenPreview }}</code>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const user = computed(() => authStore.user)
const accessToken = computed(() => authStore.accessToken)

const tokenPreview = computed(() => {
  if (!accessToken.value) return 'No token'
  // Show first 20 and last 20 chars
  const token = accessToken.value
  if (token.length <= 50) return token
  return `${token.slice(0, 20)}...${token.slice(-20)}`
})

const logout = () => {
  authStore.logout()
  router.push({ name: 'sign-in' })
}

// Optionally fetch fresh user data on mount
onMounted(async () => {
  if (authStore.isAuthenticated && !authStore.user) {
    try {
      const response = await fetch('https://dummyjson.com/auth/me', {
        headers: authStore.getAuthHeaders(),
        credentials: 'include',
      })
      if (response.ok) {
        const userData = await response.json()
        authStore.setUser(userData)
      }
    } catch (error) {
      console.error('Failed to fetch user:', error)
    }
  }
})
</script>