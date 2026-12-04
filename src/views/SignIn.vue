<template>
  <div
    dir="ltr"
    class="min-h-screen bg-neutral-02 font-primary flex items-center justify-center px-4 py-10"
  >
    <div class="w-full max-w-114 bg-neutral-01 px-8 py-10">
      <h1 class="text-heading-4 font-medium text-neutral-07">Sign In</h1>
      <p class="mt-4 text-body-5 text-neutral-04">
        Don't have an account?
        <router-link to="/signup" class="text-neutral-07 font-semibold">Sign Up</router-link>
      </p>

      <form @submit="onSubmit" class="mt-8 space-y-6">
        <div>
          <label for="username" class="block text-body-6 text-neutral-04 mb-1.5">Username</label>
          <div class="relative">
            <Field
              name="username"
              type="text"
              id="username"
              placeholder="Username"
              class="w-full border-b border-neutral-03 bg-transparent pb-3 text-body-5 text-neutral-07 placeholder:text-neutral-04 outline-none focus:border-neutral-07 peer"
            />
            <ErrorMessage
              name="username"
              class="absolute -bottom-5 left-0 text-body-6 text-red-500"
            />
          </div>
        </div>

        <div>
          <label for="password" class="block text-body-6 text-neutral-04 mb-1.5">Password</label>
          <div class="relative">
            <Field
              name="password"
              :type="showPassword ? 'text' : 'password'"
              id="password"
              placeholder="Password"
              class="w-full border-b border-neutral-03 bg-transparent pb-3 text-body-5 text-neutral-07 placeholder:text-neutral-04 outline-none focus:border-neutral-07 pr-12 peer"
            />
            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute right-0 top-1/2 -translate-y-1/2 text-neutral-04 hover:text-neutral-07 transition-colors"
              aria-label="Toggle password visibility"
            >
              <EyeIcon v-if="!showPassword" class="w-5 h-5" />
              <EyeOffIcon v-else class="w-5 h-5" />
            </button>
            <ErrorMessage
              name="password"
              class="absolute -bottom-5 left-0 text-body-6 text-red-500"
            />
          </div>
        </div>

        <div class="flex items-center justify-between">
          <label class="flex items-center gap-3 text-body-6 text-neutral-04 cursor-pointer">
            <Field
              name="remember"
              type="checkbox"
              class="mt-0.5 h-5 w-5 shrink-0 accent-neutral-07"
            />
            <span>Remember me</span>
          </label>
          <a href="#" class="text-body-6 text-neutral-04 hover:text-neutral-07 font-semibold">
            Forgot password?
          </a>
        </div>

        <div
          v-if="apiError"
          class="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-body-6"
        >
          {{ apiError }}
        </div>

        <button
          type="submit"
          :disabled="isSubmitting"
          class="w-full bg-neutral-07 py-3 text-body-5 font-medium text-neutral-01 transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="isSubmitting">Signing in...</span>
          <span v-else>Sign In</span>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useForm, Field, ErrorMessage } from 'vee-validate'
import * as zod from 'zod'
import { toTypedSchema } from '@vee-validate/zod'
import { EyeIcon, EyeOffIcon } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'
import { useRoute, useRouter } from 'vue-router'
import { login, getMe } from '@/services/api'

const showPassword = ref(false)
const isSubmitting = ref(false)
const apiError = ref(null)

// Session state lives in the auth store; the API service is the only entry
// point for auth requests (`login`, `getMe`).
const authStore = useAuthStore()
const route = useRoute()
const router = useRouter()

const validationSchema = toTypedSchema(
  zod.object({
    username: zod.string().min(1, 'Username is required'),
    password: zod.string().min(1, 'Password is required'),
    remember: zod.boolean().optional(),
  }),
)

const { handleSubmit } = useForm({
  validationSchema,
  initialValues: {
    username: '',
    password: '',
    remember: false,
  },
})

// `handleSubmit` is VeeValidate's wrapper factory. The wrapped callback
// below is the actual form handler bound in the template as `onSubmit`.
// Binding `handleSubmit` directly would bypass this callback and break
// the login flow.
const onSubmit = handleSubmit(async (values) => {
  isSubmitting.value = true
  apiError.value = null

  try {
    const expiresInMins = values.remember ? 10080 : 30

    const data = await login(values.username, values.password, expiresInMins)

    authStore.login(data, { accessToken: data.accessToken, refreshToken: data.refreshToken })

    const userData = await getMe()
    authStore.setUser(userData)

    // Return to the originally requested protected URL when present. Only
    // accept a same-app absolute path; ignore external or malformed redirects.
    const redirect = route.query.redirect
    const redirectTarget =
      typeof redirect === 'string' && redirect.startsWith('/') && !redirect.startsWith('//')
        ? redirect
        : { name: 'shop' }

    // Replace sign-in in browser history so Back does not return to the auth page.
    router.replace(redirectTarget)
  } catch (error) {
    console.error('Sign in error:', error)
    apiError.value = error.message || 'Invalid username or password'
  } finally {
    isSubmitting.value = false
  }
})
</script>
