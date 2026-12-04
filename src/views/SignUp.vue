<template>
  <div dir="ltr" class="min-h-screen bg-neutral-02 font-primary flex items-center justify-center px-4 py-10">
    <div class="w-full max-w-114 bg-neutral-01 px-8 py-10">
      <h1 class="text-heading-4 font-medium text-neutral-07">Sign Up</h1>
      <p class="mt-4 text-body-5 text-neutral-04">
        Already have an account?
        <router-link to="/signin" class="text-neutral-07 font-semibold">Sign In</router-link>
      </p>

      <form @submit="handleSubmit" class="mt-8 space-y-6">
        <div>
          <label for="firstName" class="block text-body-6 text-neutral-04 mb-1.5">Your Name</label>
          <div class="relative">
            <Field
              name="firstName"
              type="text"
              id="firstName"
              class="w-full border-b border-neutral-03 bg-transparent pb-3 text-body-5 text-neutral-07 placeholder:text-neutral-04 outline-none focus:border-neutral-07 peer"
            />
            <ErrorMessage name="firstName" class="absolute -bottom-5 left-0 text-body-6 text-red-500" />
          </div>
        </div>


        <div>
          <label for="username" class="block text-body-6 text-neutral-04 mb-1.5">Username</label>
          <div class="relative">
            <Field
              name="username"
              type="text"
              id="username"
              class="w-full border-b border-neutral-03 bg-transparent pb-3 text-body-5 text-neutral-07 placeholder:text-neutral-04 outline-none focus:border-neutral-07 peer"
            />
            <ErrorMessage name="username" class="absolute -bottom-5 left-0 text-body-6 text-red-500" />
          </div>
        </div>

        <div>
          <label for="email" class="block text-body-6 text-neutral-04 mb-1.5">Email Address</label>
          <div class="relative">
            <Field
              name="email"
              type="email"
              id="email"
              class="w-full border-b border-neutral-03 bg-transparent pb-3 text-body-5 text-neutral-07 placeholder:text-neutral-04 outline-none focus:border-neutral-07 peer"
            />
            <ErrorMessage name="email" class="absolute -bottom-5 left-0 text-body-6 text-red-500" />
          </div>
        </div>

        <div>
          <label for="password" class="block text-body-6 text-neutral-04 mb-1.5">Password</label>
          <div class="relative">
            <Field
              name="password"
              :type="showPassword ? 'text' : 'password'"
              id="password"
             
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
            <ErrorMessage name="password" class="absolute -bottom-5 left-0 text-body-6 text-red-500" />
          </div>
        </div>


        <label class="flex items-start gap-3 text-body-6 text-neutral-04">
          <Field name="accepted" type="checkbox" class="mt-0.5 h-5 w-5 shrink-0 accent-neutral-07" />
          <span>
            I agree to the
            <a href="#" class="font-semibold text-neutral-07">Privacy Policy</a>
            and
            <a href="#" class="font-semibold text-neutral-07">Terms of Service</a>
          </span>
        </label>

        <div v-if="apiError" class="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-body-6">
          {{ apiError }}
        </div>

        <button
          type="submit"
          :disabled="isSubmitting"
          class="w-full bg-neutral-07 py-3 text-body-5 font-medium text-neutral-01 transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="isSubmitting">Creating account...</span>
          <span v-else>Sign Up</span>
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
import { useRouter } from 'vue-router'
import { addUser } from '@/services/api'

const showPassword = ref(false)
const showConfirmPassword = ref(false)
const isSubmitting = ref(false)
const apiError = ref(null)

const router = useRouter()

const validationSchema = toTypedSchema(
  zod.object({
    firstName: zod.string().min(2, 'First name must be at least 2 characters').min(1, 'First name is required'),
    lastName: zod.string().min(2, 'Last name must be at least 2 characters').min(1, 'Last name is required'),
    username: zod.string().min(3, 'Username must be at least 3 characters').min(1, 'Username is required').regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
    email: zod.string().email('Please enter a valid email address').min(1, 'Email is required'),
    password: zod.string().min(8, 'Password must be at least 8 characters').min(1, 'Password is required'),
    confirmPassword: zod.string().min(1, 'Please confirm your password'),
    accepted: zod.boolean().refine(val => val === true, 'You must accept the terms and conditions'),
  }).refine(data => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })
)

const { handleSubmit } = useForm({
  validationSchema,
  initialValues: {
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    accepted: false,
  },
  validateOnMount: true,
})

const onSubmit = handleSubmit(async (values) => {
  isSubmitting.value = true
  apiError.value = null

  try {
    const data = await addUser({
      firstName: values.firstName,
      lastName: values.lastName,
      username: values.username,
      email: values.email,
      password: values.password,
    })

    alert('Account created successfully! Please sign in with your credentials.')

    router.push({ name: 'sign-in' })
  } catch (error) {
    console.error('Sign up error:', error)
    apiError.value = error.message || 'Registration failed. Please try again.'
  } finally {
    isSubmitting.value = false
  }
})
</script>