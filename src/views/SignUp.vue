<template>
  <div dir="rtl" class="min-h-screen bg-neutral-02 font-primary flex items-center justify-center px-4 py-10">
    <div class="w-full max-w-114 bg-neutral-01 px-8 py-10">
      <h1 class="text-heading-4 font-medium text-neutral-07">ثبت‌نام</h1>
      <p class="mt-4 text-body-5 text-neutral-04">
        قبلاً حساب کاربری دارید؟
        <a href="#" class="text-neutral-07 font-semibold">ورود</a>
      </p>

      <form class="mt-8 space-y-6" @submit.prevent>
        <label class="block">
          <span class="sr-only">نام شما</span>
          <input
            v-model="form.name"
            type="text"
            placeholder="نام شما"
            class="w-full border-b border-neutral-03 bg-transparent pb-3 text-body-5 text-neutral-07 placeholder:text-neutral-04 outline-none focus:border-neutral-07"
          />
        </label>

        <label class="block">
          <span class="sr-only">نام کاربری</span>
          <input
            v-model="form.username"
            type="text"
            placeholder="نام کاربری"
            class="w-full border-b border-neutral-03 bg-transparent pb-3 text-body-5 text-neutral-07 placeholder:text-neutral-04 outline-none focus:border-neutral-07"
          />
        </label>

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

        <label class="flex items-start gap-3 text-body-6 text-neutral-04">
          <input
            v-model="form.accepted"
            type="checkbox"
            class="mt-0.5 h-5 w-5 shrink-0 accent-neutral-07"
          />
          <span>
            با
            <a href="#" class="font-semibold text-neutral-07">سیاست حفظ حریم خصوصی</a>
            و
            <a href="#" class="font-semibold text-neutral-07">شرایط استفاده</a>
            موافقم
          </span>
        </label>

        <button
          type="submit"
          class="w-full bg-neutral-07 py-3 text-body-5 font-medium text-neutral-01 transition-opacity hover:opacity-90"
        >
          ثبت‌نام
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const form = reactive({
  name: '',
  username: '',
  email: '',
  password: '',
  accepted: false,
})
</script>
