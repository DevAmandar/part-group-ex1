import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const accessToken = ref(null)
  const refreshToken = ref(null)
  const isAuthenticated = computed(() => !!accessToken.value)

  function setUser(userData) {
    user.value = userData
  }

  function setTokens(tokens) {
    accessToken.value = tokens.accessToken
    refreshToken.value = tokens.refreshToken
  }

  function login(userData, tokens) {
    user.value = userData
    accessToken.value = tokens.accessToken
    refreshToken.value = tokens.refreshToken
  }

  function logout() {
    user.value = null
    accessToken.value = null
    refreshToken.value = null
  }

  // For making authenticated API calls
  function getAuthHeaders() {
    return {
      Authorization: `Bearer ${accessToken.value}`,
      'Content-Type': 'application/json',
    }
  }

  return {
    user,
    accessToken,
    refreshToken,
    isAuthenticated,
    setUser,
    setTokens,
    login,
    logout,
    getAuthHeaders,
  }
}, {
  persist: true
})