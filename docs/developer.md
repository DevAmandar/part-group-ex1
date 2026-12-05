# DEVELOPER.md

مرجع تصمیم‌های پیاده‌سازی برای برنامه‌نویس. ایجنت این فایل را نمی‌خواند.

---

## Auth — تصمیم‌های باز

قبل از پیاده‌سازی، این‌ها را مشخص کن و در یک پیام به ایجنت بده:

- [ ] **مسیر auth:** Bearer Token در localStorage؟ یا HttpOnly Cookie؟
- [ ] **شکل `auth.store`:** state/getters/actions (مثلاً `user`, `isAuthenticated`, `fetchMe`, `logout`)
- [ ] **منبع `isAuthenticated`:** بر اساس توکن؟ بر اساس `user`؟ هر دو؟
- [ ] **`http.js`:** baseURL، timeout، `withCredentials`، محل interceptors

> بعد از تصمیم، همه را یک‌جا به ایجنت بده — نه تکه‌تکه. وگرنه حدس می‌زند.

---

## Route Guard — چه چیزی از ایجنت بپرسی

AGENT.md فقط قواعد ثابت را دارد (meta.requiresAuth، beforeEach، lazy-load). این تصمیم‌ها بازن:

- [ ] `fetchMe` کجا صدا زده می‌شود و چند بار؟ (یک بار در طول عمر اپ؟ در هر navigation؟)
- [ ] اگر `fetchMe` خطای شبکه داد، رفتار چیست؟ (try/catch + redirect به login؟)
- [ ] کاربر لاگین‌کرده‌ای که به `/login` می‌رود، به کجا هدایت شود؟
- [ ] `query.redirect` بعد از login چطور مصرف می‌شود؟

> این‌ها را با تصمیم‌های Auth هماهنگ کن (منبع `isAuthenticated` و `fetchMe`).

---

## Error Handling / Toast — چه چیزی از ایجنت بپرسی

AGENT.md فقط قواعد ثابت را دارد (vue-sonner، interceptor، پیام فارسی، موفقیت در UI). این تصمیم‌ها بازن:

- [ ] رفتار 401: toast بزند یا بی‌صدا به login برود؟ (با Route Guard هماهنگ باشد)
- [ ] درخواست‌های silent چطور علامت‌گذاری می‌شوند؟ (`config.silent = true`؟ پارامتر جدا؟)
- [ ] خطای شبکه (بدون response) چه پیامی داشته باشد؟
- [ ] `toast.success` دقیقاً کجا صدا زده شود؟ (کامپوننت/ویو — نه store/service)
- [ ] شکل کامل `http.js` (interceptors، ترتیب، رفتار 401/silent)

> شکل `http.js` به تصمیم Auth وابسته است — اول Auth را نهایی کن.


---

## Forms — تصمیم‌های باز

AGENT.md قاعده را دارد (useForm، schema جدا، پیام فارسی، `v-bind`، `type="button"`). این تصمیم‌ها بازن:

- [ ] **فیلدهای فرم:** کدام فیلدها؟ (ایمیل، رمز، ...)
- [ ] **Schema:** در `src/validators/xxx.schema.js` — قواعد اعتبارسنجی هر فیلد
- [ ] **پیام خطا:** متن فارسی برای هر قاعده
- [ ] **`v-model` + `v-bind="xxxProps"`:** هر دو با هم (نه یکی بدون دیگری)
- [ ] **`handleSubmit`:** async است؟ عملیات شبکه به کدام سرویس سپرده می‌شود؟
- [ ] **خطای سرور:** خطای فیلد از backend چطور به فیلد نگاشت می‌شود؟ (`setFieldError`؟)
- [ ] **`isSubmitting`:** از `useForm` گرفته شود و دکمه با آن disable شود
- [ ] **`resetForm` / `setValues`:** بعد از موفقیت یا برای فرم ویرایش لازم است؟
- [ ] **فرم چندمرحله‌ای یا وابسته:** فیلدی به فیلد دیگر وابسته است؟ (`watch` + `setFieldValue`؟)

---

## سوالات کلیدی Loading State برای پروژه Vue

**۱. کجا مسئولیت Loading رو نگه می‌دارم؟**
آیا State لود در کامپوننت والد، در Composable مشترک (`useFetch`)، یا در Pinia store مدیریت می‌شه؟ این تصمیم تعیین می‌کنه بقیه چیزها کجا زندگی کنن.

**۲. آیا همه حالت‌ها رو مدل کرده‌ام؟**
یک Union Type ساده مثل `idle | loading | success | error | empty` داری، یا چندتا `ref` جداگانه (`isLoading`، `isError`، `data`) که می‌تونن هم‌زمان true بشن؟ اولی جلوی خیلی از باگ‌ها رو می‌گیره.

**۳. تجربه کاربر با این Loading چیه؟**
Spinner یا Skeleton؟ اگه درخواست زیر ~۳۰۰ms طول بکشه اصلاً نشونش بدم؟ اگه طولانی شد پیام یا دکمه Cancel بذارم؟ Layout هنگام لود نمی‌پره؟

**۴. Race Condition و لغو درخواست رو چطور مدیریت می‌کنم؟**
اگه کاربر سریع دو بار کلیک کرد یا بین تب‌ها جابه‌جا شد، درخواست قبلی با `AbortController` لغو می‌شه؟ `onUnmounted` جلوی setState روی کامپوننت مرده رو می‌گیره؟

**۵. آیا از ابزارهای آماده Vue استفاده می‌کنم یا دستی؟**
`<Suspense>`، `defineAsyncComponent`، یا کتابخانه‌ای مثل TanStack Query / SWR که خودش حالت‌های loading/error/stale رو مدیریت می‌کنه — کدوم برای این پروژه منطقی‌تره؟

**۶. آیا برای Screen Reader قابل فهمه؟**
`aria-busy` و `aria-live` گذاشتی؟ فوکوس کاربر حین لود جابه‌جا نمی‌شه؟

---
## CODER PROMPT TEMPLATE (اجباری)
هر پرامپت کدنویس باید این ساختار را داشته باشد:
1. ## Role
2. ## Context (inline TL;DR از CONTRACT — ≤300 words)
3. ## Task (What only)
4. ## Must / Must-Not (از CONTRACT + Gates)
5. ## Inputs (فایل‌ها + TL;DR)
6. ## Acceptance Criteria (testable — از Gateها)
7. ## Output File List
8. ## Anti-Patterns (از ERROR_BOUNDARY + ROOT_CAUSE examples)

---


### ⁧الگوی پرامپت بازنویسی

من اسکلت اولیه هدر رو در فایل template.txt چیدم تا ساختار ذهنی‌ام رو ببینی. این اسکلت صرفاً راهنماست و نباید عیناً کپی بشه — باید از نو با تگ‌های معنایی و استایل صحیح بازنویسی بشه.⁩

⁧هدف چیدمان:
⁩


⁧جزییات:

⁧خروجی مورد انتظار
کامپوننت Header با تگ‌های معنایی، کلاس‌های صحیح، و استایل‌های تمیز. تا حد امکان استفاده از design system هایی که تعریف کردیم⁩
