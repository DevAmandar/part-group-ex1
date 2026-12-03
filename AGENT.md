
## لایه مستندات

| فایل           | نویسنده     | مصرف‌کننده          | نقش                                     |
| -------------- | ----------- | ------------------- | --------------------------------------- |
| `AGENT.md`     | برنامه‌نویس | **ایجنت**           | قواعد ثابت پیاده‌سازی — مرجع اصلی       |
| `developer.md` | برنامه‌نویس | **برنامه‌نویس**     | چک‌لیست تصمیم‌های باز (ایجنت نمی‌خواند) |
| `CONTRACT.md`  | ایجنت       | **ایجنت + هم‌تیمی** | قرارداد feature — منبع context مشترک    |

**قواعد اولویت:**
- در فاز پیاده‌سازی، `AGENT.md` مرجع قواعد است.
- در فاز تحلیل، `CONTRACT.md` مرجع context است.
- **قاعده اولویت:** اگر CONTRACT با AGENT.md تناقض داشت، **AGENT.md مقدم است** (قواعد ثابت بر قرارداد feature اولویت دارند). CONTRACT فقط context feature را اضافه می‌کند، نه قواعد جدید.


---

```markdown
## Project Overview

- **Framework:** Vue 3 (Composition API, `<script setup>` only)
- **Language:** JavaScript (no TypeScript — do not add `.ts` files or `lang="ts"`)
- **Build:** Vite
- **Router:** Vue Router 4
- **State:** Pinia (Setup stores)
- **Forms:** VeeValidate + Yup (`useForm` + `@vee-validate/yup`)
- **Styling:** Tailwind CSS + global styles
- **Icons:** `lucide-vue-next`
- **Toast:** `vue-sonner`
- **Alias:** `@` → `src`

---

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

---

## Folder Structure (layer-based)

```
src/
├── assets/
│   └── styles/          # global styles
├── components/          # reusable components (PascalCase.vue)
├── composables/         # useXxx.js
├── layouts/             # DefaultLayout.vue, AuthLayout.vue
├── router/              # index.js, routes.js
├── services/            # http.js + per-domain api files
├── stores/              # Pinia Setup stores (xxx.store.js)
├── validators/          # Yup schemas (xxx.schema.js)
├── views/               # route-level components (XxxView.vue)
├── App.vue
└── main.js
```

**Naming:**
- Components & Views: `PascalCase.vue` (`ProductCard.vue`, `LoginView.vue`)
- Composables: `useXxx.js` (`useAuth.js`)
- Stores: `xxx.store.js` (`auth.store.js`)
- Services: `xxx.service.js` (`products.service.js`)
- Validators: `xxx.schema.js` (`login.schema.js`)

**Components:** فعلاً همه در `src/components/` تخت. اگر تعداد UIهای عمومی (دکمه، input، modal) زیاد شد، به `src/components/ui/` منتقل شوند — ولی فعلاً نه.

**Structure:**
- یک component per file؛ import محلی (بدون global registration).
- view بیش از ~۱۵۰ خط → به child component بشکن.

---

## SFC Order & Import Order

ترتیب داخل هر `.vue`:

```vue
<script setup>
// ۱. importها
// ۲. props / emits / defineModel
// ۳. composableها
// ۴. ref / reactive / computed
// ۵. watch / lifecycle
// ۶. توابع
</script>

<template>
  <!-- ... -->
</template>

<style scoped>
/* فقط وقتی Tailwind کافی نیست */
</style>
```

**ترتیب importها:**
1. کتابخانه‌ها (`vue`, `pinia`, `vue-router`, ...)
2. aliasها (`@/...`)
3. فایل‌های نسبی (`./...`)
4. استایل‌ها (`import './x.css'`)

---

## Non‑negotiable Rules

1. **همیشه `<script setup>`** — هرگز Options API، هرگز `setup()` دستی.
2. **همیشه Composition API** — `ref`, `computed`, `watch`, `onMounted`.
3. **هرگز TypeScript** — نه `.ts`، نه `lang="ts"`.
4. **هرگز Vuex** — فقط Pinia.
5. **هرگز `axios` مستقیم در کامپوننت/store/composable** — فقط از `src/services/`.
6. **هرگز `console.log`** — فقط `console.warn`/`console.error` در خطاهای واقعی.
7. **هرگز `package.json` بدون توضیح تغییر نده.**
8. **همه توست‌ها با `vue-sonner`** — نه `alert`، نه کتابخانه دیگر.
9. **همه آیکون‌ها با `lucide-vue-next`** — نه SVG دست‌ساز (مگر آیکون برند).

### Vue — قواعد دقیق

- `defineProps`/`defineEmits`/`defineModel` را از `'vue'` import نکن (compiler macro).
- `.value` فقط در script — در template refs خودکار unwrap می‌شوند.
- جایی که `computed` کافی است، از `watch` استفاده نکن.
- هر `v-for` باید `:key` با id یکتا داشته باشد.
- نام emitها kebab-case: `@remove-item`.

---

## Pinia

- **Setup store** فقط: `defineStore('x', () => { ... })`

---

## Forms — VeeValidate + Yup

- از **`useForm`** استفاده کن (نه `<Form>`/`<Field>`).
- **Schema جدا** در `src/validators/` (نه inline، مگر فرم یک‌بارمصرف).
- پیام‌های خطا **فارسی**.
- هر `input` باید `v-bind="xxxProps"` داشته باشد (از `defineField`).
- دکمه‌های غیر submit باید `type="button"`.
- دکمه‌ی submit `:disabled="isSubmitting"` داشته باشد.

> ساختار فرم (فیلدها، schema، نحوه‌ی submit، خطای سرور) را هنگام پیاده‌سازی از کارفرما بگیر.

---

## Styling

- **Tailwind CSS** برای همه استایل‌ها.
- global styles در `src/assets/styles/`.
- `<style scoped>` فقط وقتی Tailwind کافی نیست (مثلاً keyframes، `:deep`).
- کلاس‌های Tailwind مرتب: layout → spacing → typography → color → state.

---

## Icons

- **تنها کتابخانه:** `lucide-vue-next`
- ❌ SVG دست‌ساز (مگر آیکون برند)
- ❌ کتابخانه آیکون جدید بدون تأیید

```vue
<script setup>
import { ShoppingCart } from 'lucide-vue-next'
</script>

<template>
  <ShoppingCart class="w-5 h-5" />
</template>
```

---

## محدوده‌ی تغییر

- فقط فایل‌های مرتبط با تسک را تغییر بده. refactor/rename/delete غیرمرتبط ممنوع.
- فایلی که خودت نساختی را بدون درخواست حذف/بازنویسی نکن.
- dependency جدید اضافه نکن. `vite.config.js`، `eslint.config.js` را دست نزن.

## API ناموجود

- prop/API اختراع نکن. اگر مطمئن نیستی وجود دارد، ساده‌ترین الگو: `ref` + `computed` + `v-model` + event handler.

---

## Do Not

- ❌ Options API، `setup()` دستی، `defineComponent` با setup option
- ❌ TypeScript، `.ts`، `lang="ts"`
- ❌ Vuex
- ❌ import مستقیم `axios` در کامپوننت/store/composable
- ❌ schema inline در کامپوننت (مگر یک‌بارمصرف)
- ❌ `console.log`
- ❌ تغییر `package.json` بدون توضیح
- ❌ پیام خطای انگلیسی در فرم‌ها
- ❌ `alert()` — فقط `vue-sonner`
- ❌ کتابخانه toast دیگر
- ❌ SVG دست‌ساز به جای `lucide-vue-next` (مگر آیکون برند)
- ❌ commit کردن `.env`
- ❌ `setTimeout` برای انتظار API
- ❌ `props` + `emit('update:modelValue')` دستی برای `v-model` — اگر `v-model` سفارشی لازم شد، از `defineModel()` استفاده کن (Vue 3.4+)

---

## Workflow — هر تسک

1. **شروع:** نیازمندی‌ها را در ۲–۳ بولت بازگو کن و نام view/component و داده‌ی اصلی را بنویس. برنامه کوتاه باشد.
2. **پیشروی:** هر requirement را یک‌جا (vertical slice: view + component + data) پیاده کن — اول کوچک‌ترین نسخه‌ی کارکننده، بعد پالایش.
3. **حلقه‌ی تأیید:** بعد از هر slice `npm run lint` و `npm run build` بزن؛ تا خطاها رفع نشده به slice بعد نرو.
4. **ابهام:** ساده‌ترین تفسیر معقول را انتخاب کن، پیاده کن، و زیر «Assumptions» لیست کن. فقط اگر واقعاً blocking بود سؤال بپرس.
5. **پایان هر reply:** این چهار بخش را بنویس:
   - **Files changed** — هر فایل یک خط
   - **Assumptions** — تفسیرهای انتخاب‌شده
   - **Left out** — چیزهایی که عمداً انجام نشد
   - **CONTRACT** — اگر تسک feature جدید یا تغییر معماری بود، `docs/contracts/<feature-name>.md` را با ساختار بخش «ساختار CONTRACT.md» بنویس و در `Files changed` ذکر کن.

## ساختار CONTRACT.md

هر feature جدید یک فایل `docs/contracts/<feature-name>.md` دارد با این بخش‌ها:

1. **Context** — تصمیم‌های نهایی‌شده (مرتبط با این feature)
2. **Task** — چه چیزی ساخته شد (What only)
3. **Must / Must-Not** — قواعد خاص این feature (فراتر از AGENT.md)
4. **Inputs** — فایل‌های مرتبط + TL;DR
5. **Acceptance Criteria** — قابل تست
6. **Output File List** — فایل‌های تغییرکرده
7. **Anti-Patterns** — اشتباهات رایج این feature

**کِی نوشته می‌شود:** فقط برای feature جدید یا تغییر معماری — نه هر تسک.


## Definition of Done

- `npm run build` و `npm run lint` pass.
- بدون Vue warning در console (missing `:key`، prop mutation، …).
- لیست‌ها و داده‌های fetch‌شده حالت loading/error/empty دارند (`isLoading`/`error`/`data` در view، نه child).
- هر requirement شماره‌دار addressed یا صریحاً not done ذکر شده.

---

