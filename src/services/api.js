import axios from 'axios'
import { useAuthStore } from '@/stores/auth'

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: true,
})

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const authStore = useAuthStore()
  if (authStore.accessToken) {
    config.headers.Authorization = `Bearer ${authStore.accessToken}`
  }
  return config
})

// ==================== AUTH ====================

export async function login(username, password, expiresInMins = 30) {
  const { data } = await api.post('/auth/login', { username, password, expiresInMins })
  return data
}

export async function getMe() {
  const { data } = await api.get('/auth/me')
  return data
}

export async function refreshToken(refreshToken = null, expiresInMins = 30) {
  const { data } = await api.post('/auth/refresh', { refreshToken, expiresInMins })
  return data
}

// ==================== USERS ====================

export async function getUsers(limit = 30, skip = 0, select = '') {
  const params = { limit, skip, ...(select && { select }) }
  const { data } = await api.get('/users', { params })
  return data
}

export async function getUserById(id, select = '') {
  const params = select ? { select } : {}
  const { data } = await api.get(`/users/${id}`, { params })
  return data
}

export async function searchUsers(query, limit = 30, skip = 0, select = '') {
  const params = { q: query, limit, skip, ...(select && { select }) }
  const { data } = await api.get('/users/search', { params })
  return data
}

export async function filterUsers(key, value, limit = 30, skip = 0, select = '') {
  const params = { key, value, limit, skip, ...(select && { select }) }
  const { data } = await api.get('/users/filter', { params })
  return data
}

export async function addUser(userData) {
  const { data } = await api.post('/users/add', userData)
  return data
}

export async function updateUser(id, userData) {
  const { data } = await api.put(`/users/${id}`, userData)
  return data
}

export async function deleteUser(id) {
  const { data } = await api.delete(`/users/${id}`)
  return data
}

// ==================== USER RELATED ====================

export async function getUserCarts(userId, limit = 30, skip = 0) {
  const { data } = await api.get(`/users/${userId}/carts`, { params: { limit, skip } })
  return data
}

export async function getUserPosts(userId, limit = 30, skip = 0) {
  const { data } = await api.get(`/users/${userId}/posts`, { params: { limit, skip } })
  return data
}

export async function getUserTodos(userId, limit = 30, skip = 0) {
  const { data } = await api.get(`/users/${userId}/todos`, { params: { limit, skip } })
  return data
}

export default api