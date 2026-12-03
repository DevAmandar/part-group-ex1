<template>
  <div dir="rtl" class="min-h-screen bg-neutral-02 font-primary flex items-center justify-center px-4 py-10">
    <div class="w-full max-w-114 bg-neutral-01 px-8 py-10">
      <h1 class="text-heading-4 font-medium text-neutral-07">ورود</h1>
      <p class="mt-4 text-body-5 text-neutral-04">
        حسابی ندارید؟
        <router-link to="/signup" class="text-neutral-07 font-semibold">ثبت‌نام</router-link>
      </p>

      <form class="mt-8 space-y-6" @submit.prevent="handleSubmit">
        <label class="block">
          <span class="sr-only">آدرس ایمیل</span>
          <input
            v-model="form.email"
            type="email"
            placeholder="آدرس ایمیل"
            class="w-full border-b border-neutral-03 bg-transparent pb-3 text-body-5 text-neutral-07 placeholder:text-neutral-04 outline-none focus:border-neutral-07"
          />
        </label>

        <label class="block">
          <span class="sr-only">رمز عبور</span>
          <input
            v-model="form.password"
            type="password"
            placeholder="رمز عبور"
            class="w-full border-b border-neutral-03 bg-transparent pb-3 text-body-5 text-neutral-07 placeholder:text-neutral-04 outline-none focus:border-neutral-07"
          />
        </label>

        <div class="flex items-center justify-between">
          <label class="flex items-center gap-3 text-body-6 text-neutral-04 cursor-pointer">
            <input
              v-model="form.remember"
              type="checkbox"
              class="mt-0.5 h-5 w-5 shrink-0 accent-neutral-07"
            />
            <span>به یاد بسپار</span>
          </label>
          <a href="#" class="text-body-6 text-neutral-04 hover:text-neutral-07 font-semibold">
            رمز عبور را فراموش کرده‌ام
          </a>
        </div>

        <button
          type="submit"
          class="w-full bg-neutral-07 py-3 text-body-5 font-medium text-neutral-01 transition-opacity hover:opacity-90"
        >
          ورود
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const form = reactive({
  email: '',
  password: '',
  remember: false,
})

const handleSubmit = () => {
  console.log('Sign in form submitted:', form)
  // TODO: Implement sign in logic
}
</script>

<style scoped></style>