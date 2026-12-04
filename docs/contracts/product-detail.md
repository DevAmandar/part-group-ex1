# CONTRACT.md — ویژگی: صفحه جزئیات محصول (Product Detail)

## ۱. Context — تصمیم‌های نهایی‌شده (مرتبط با این feature)

- پروژه با Vue 3 (Composition API, `<script setup>`)، Vite، Tailwind CSS، Vue Router 4 و Pinia ساخته می‌شود.
- آیکون‌ها فقط از `lucide-vue-next` استفاده می‌شوند (برخلاف SVG دست‌ساز).
- استایل‌ها با Tailwind و توکن‌های رنگ در `src/assets/main.css`.
- نمونه داده‌ی محصول بر اساس estructura `dummyjson` است.
- روت صفحه جزئیات محصول در **`/products/:id`** (슬러گ/مجرد) تعریف می‌شود و detailed data از همان instance مشترک اکسیوس (`src/services/api.js`) fetch می‌شود.
- نقطه پایگاه API: `products/:id` (در `src/services/api.js` با `baseURL: 'https://dummyjson.com'`).

## ۲. Task — چه چیزی ساخته شد (What only)

- صفحه جزئیات محصول (`ProductDetailView.vue`) با دو ستون (تصویر اصلی چپ و مشخصات راست).
- breadcrumb در بالای صفحه که مسیر محصول از `home` شروع می‌شود.
- نمایش تصویر اصلی با نسبت استاندارد ۱:۱، دکمه‌های قبل/بعد با آیکون arrow-left/right.
- badge "New" اگر `meta.createdAt` کمتر از یک هفته باشد، و badge تخفیف با بکگراند سبز اگر `discountPercentage` وجود داشته باشد.
- لیست تصاویر کوچک در پایین عکس اصلی با قابلیت تغییر تصویر اصلی در صورت کلیک و نشان دادن عکس فعال.
- سمت راست: تعداد ستاره‌ای، تعداد reviews (x Reviews)، تیتر محصول بولد، توضیحات با فونت کوچک/رنگ کم‌اهمیت، قیمت فعلی بولد و قیمت قبلی با خط‌کشیده.
- خط divider کمرنگ، زمان باقی‌مانده تخفیف (شروع از ۲ روز ۱۲ ساعت ۴۵ دقیقه ۵ ثانیه) به‌صورت **تایمر واقعی** که هر ثانیه کم می‌شود و برچسب‌های days/hours/minutes/seconds **زیر باکس‌ها** قرار دارند، خط divider، ابعاد محصول (measurements) با فرمت mixed fraction، انتخاب رنگ با ۴ کتابه رنگ و تغییر نام رنگ، ردیف quantidade + wishlist outline، دکمه Add to Cart، خط divider، جدول مشخصات (SKU, CATEGORY, ...).
- سه تب: Additional info, Questions, Reviews که هرکدام محتوای مربوط به خودشان را نمایش می‌دهد.
- هدر و فوتر از پروژه استفاده می‌شوند.
- منطق تایمر در composable (`useCountdown`) و بخش‌های مستقل (گالری، شمارش معکوس، تب‌ها) در component جداگانه قرار گرفته‌اند.
- هر فایل یک component/view/table-free ساختار.

## ۳. Must / Must-Not — قوانین خاص این feature (فراتر از AGENT.md)

- Must: `<script setup>` و Composition API فقط.
- Must: آیکون‌ها فقط از `lucide-vue-next`.
- Must: axios مستقیم در کامپوننت استفاده نشود؛ از `src/services/api.js` استفاده شود.
- Must: هر `v-for` باید `:key` یکتا داشته باشد.
- Must: استایل‌ها با Tailwind؛ `<style scoped>` فقط وقتی Tailwind کافی نباشد.
- Must-Not: TypeScript / `.ts` / `lang="ts"`.
- Must-Not: `console.log` (فقط `console.warn`/`console.error` در خطاهای واقعی).
- Must-Not: فایل‌های غیرمرتبط با تسک را تغییر نمی‌دهد.

## ۴. Inputs — فایل‌های مرتبط + TL;DR

- `src/views/ProductDetailView.vue` — view اصلی صفحه جزئیات محصول (سبک‌شده با استفاده از کامپوننت‌ها).
- `src/components/product/ProductGallery.vue` — گالری تصویر اصلی + بج‌ها + فلش‌ها + تصاویر کوچک.
- `src/components/product/ProductCountdown.vue` — باکس‌های شمارش معکوس با برچسب زیر باکس.
- `src/components/product/ProductTabs.vue` — تب‌های Additional info / Questions / Reviews.
- `src/composables/product/useCountdown.js` — منطق تایمر واقعی با پاک‌سازی در unmount.
- `src/router/index.js` — روت `/products/:id`.
- `src/services/api.js` — instance مشترک اکسیوس (baseURL dummyjson).
- `src/components/Header.vue`، `src/components/Footer.vue`، `src/components/NavLink.vue` — کامپوننت‌های reused.
- `src/assets/main.css` — توکن‌های رنگ و فونت.

## ۵. Acceptance Criteria — قابل تست

- `npm run build` موفقیت‌آمیز بدون خطا باشد.
- روت `/products/1` صفحه جزئیات محصول را نشان می‌دهد و محصول از `/products/1` دریافت می‌شود.
- تصویر اصلی نسبت ۱:۱ دارد.
- اگر `meta.createdAt` کمتر از یک هفته باشد، badge "New" نمایش داده می‌شود.
- اگر `discountPercentage` بزرگتر از صفر باشد، badge تخفیف سبز نمایش داده می‌شود.
- کلیک روی هر تصویر کوچک، تصویر اصلی را تغییر می‌دهد و کلاس فعال روی تصویر کوچک اعمال می‌شود.
- قیمت فعلی بولد است و قیمت قبلی خط‌کشیده است.
- سه تب Additional info / Questions / Reviews محتوای مربوط به خودشان را نمایش می‌دهند.
- هیچ `console.log` و هیچ `.ts` فایل جدید وجود ندارد.

## ۶. Output File List — فایل‌های تغییرکرده

- `src/views/ProductDetailView.vue` — بازنویسی کامل با fetch از api و روت slug؛ انتقال بخش‌ها به کامپوننت.
- `src/components/product/ProductGallery.vue` — جدید.
- `src/components/product/ProductCountdown.vue` — جدید (تایمر واقعی، برچسب زیر باکس).
- `src/components/product/ProductTabs.vue` — جدید.
- `src/composables/product/useCountdown.js` — جدید.
- `src/router/index.js` — مسیر `/products/:id`.
- `src/components/Header.vue` — جدید (هدر با logo، cart، wishlist).
- `src/components/Footer.vue` — جدید (فوتر با لینک‌های سایت و شبکه‌های اجتماعی).
- `src/components/NavLink.vue` — جدید (wrapper RouterLink).
- `src/views/HomeView.vue` — جدید (صفحه اصلی ساده).
- `src/App.vue` — به‌روزرسانی با Header / Footer / RouterView.
- `src/main.js` — import صحیح `piniaPluginPersistedstate`.
- `CONTRACT.md` — این فایل (در روت پروژه).
- `docs/contracts/product-detail.md` — حذف شد.

## ۷. Anti-Patterns — اشتباهات رایج این feature

- import مستقیم axios در کامپوننت/view (باید از services/api.js استفاده شود).
- استفاده از Options API یا `setup()` دستی.
- استفاده از SVG دکمه‌های ArrowLeft/ArrowRight به جای `lucide-vue-next`.
- hardcode کردن product id به جای خواندن از `route.params.id`.
- حذف `:key` از لیست‌های `v-for`.
- اضافه کردن dependency جدید غیرضروری.
