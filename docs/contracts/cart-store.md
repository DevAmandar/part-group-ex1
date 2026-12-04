# CONTRACT.md — ویژگی: استور سبد خرید (Cart Store)

## ۱. Context — تصمیم‌های نهایی‌شده (مرتبط با این feature)

- مدیریت state با Pinia و **Setup Store** (`defineStore('cart', () => { ... })`).
- استور در `src/stores/cart.store.js` قرار می‌گیرد (طبق نام‌گذاری `xxx.store.js` در AGENT.md).
- منبع داده‌ی آیتم‌ها، محصولی است که `ProductDetailView.vue` از `src/services/api.js` می‌گیرد.
- طبق تصمیم قیمت‌گذاری این پروژه (نه یک تضمین از API دمی‌جیسون)، `product.price` قیمت پایه/قبل از تخفیف است و `discountPercentage` درصد تخفیف را مشخص می‌کند.
- **شکاف پیاده‌سازی شناخته‌شده:** استور فعلی `product.price` را مستقیم در `item.price` ذخیره و در `totalPrice` استفاده می‌کند، در حالی که صفحه‌ی جزئیات نیز همین مقدار را فعلاً به‌عنوان قیمت فعلی نشان می‌دهد. تا زمان اصلاح محاسبه، total سبد تخفیف را اعمال نمی‌کند؛ این رفتار فعلی، قرارداد قیمت مورد انتظار نیست.
- آیتم‌ها با ترکیب `product.id` و رنگ انتخاب‌شده یکتا می‌شوند؛ افزودن دوباره‌ی همان محصول و رنگ، فقط تعداد را زیاد می‌کند.
- تعداد هر آیتم به `stock` محصول محدود می‌شود.
- استور با `persist: true` در localStorage نگه داشته می‌شود (هم‌راستا با `auth`).

## ۲. Task — چه چیزی ساخته شد (What only)

- استور سبد خرید با state `items` و getterهای `totalItems`، `totalPrice` و `isEmpty`.
- اکشن‌های `addItem(product, quantity, color)`، `removeItem(key)`، `updateQuantity(key, quantity)` و `clearCart()`.
- اتصال دکمه‌ی **Add to Cart** در `ProductDetailView.vue` به `addItem` با تعداد و رنگ انتخاب‌شده.
- نمایش تعداد موجود در سبد برای این محصول روی خود دکمه: وقتی `cartQuantity > 0` باشد متن دکمه `In cart: N` و در غیر این صورت `Add to Cart` است.
- کنترل تعداد (`qty-value`) مستقل از سبد است و همیشه با مقدار پیش‌فرض ۱ شروع می‌شود.
- ذخیره‌ی آیتم به شکل `{ key, id, title, price, thumbnail, stock, color, quantity }`.

## ۳. Must / Must-Not — قوانین خاص این feature (فراتر از AGENT.md)

- Must: فقط Setup Store؛ بدون Options Store.
- Must: getterها با `computed` و state با `ref`.
- Must: کلید یکتای آیتم از `id` + `color` ساخته شود.
- Must: افزودن محصول تکراری با همان رنگ، ردیف جدید نسازد و quantity را افزایش دهد.
- Must: quantity در محدوده‌ی `1..stock` بماند؛ `updateQuantity` با مقدار صفر یا کمتر آیتم را حذف کند.
- Must: پس از رفع شکاف قیمت، `item.price` قیمت قابل پرداخت هر واحد باشد (قیمت تخفیف‌خورده، در صورت وجود تخفیف) تا `totalPrice` با مبلغ قابل پرداخت هماهنگ بماند.
- Must-Not: منطق سبد در view تکرار نشود؛ view فقط اکشن استور را صدا بزند.
- Must-Not: درخواست API یا axios در استور.
- Must-Not: تغییر کامپوننت‌های خارج از محدوده‌ی تسک (Header، صفحه‌های دیگر و …).

## ۴. Inputs — فایل‌های مرتبط + TL;DR

- `src/stores/cart.store.js` — استور جدید سبد خرید.
- `src/views/ProductDetailView.vue` — فراخوانی `addItem` در `addToCart` با `quantity` و `selectedColor`.
- `src/stores/auth.js` — الگوی Setup Store و persist.
- `src/main.js` — نصب Pinia و `pinia-plugin-persistedstate`.

## ۵. Acceptance Criteria — قابل تست

- `npm run build` موفق باشد.
- کلیک روی **Add to Cart** یک آیتم با id، عنوان، قیمت، تصویر، رنگ و تعداد انتخاب‌شده به `items` اضافه کند.
- اگر از این محصول آیتمی در سبد باشد، متن داخل دکمه `In cart: N` (مجموع تعداد همان محصول در سبد) شود؛ در غیر این صورت `Add to Cart` بماند.
- کنترل تعداد (`qty-value`) بعد از افزودن یا لود صفحه تغییر نکند و همان مقدار انتخاب‌شده/پیش‌فرض ۱ بماند.
- افزودن دوباره‌ی همان محصول با همان رنگ، تعداد همان آیتم را زیاد کند و ردیف تکراری ایجاد نکند.
- `totalItems` مجموع تعدادها و `totalPrice` مجموع `item.price × quantity` باشد؛ پس از اصلاح شکاف قیمت، `item.price` باید قیمت قابل پرداخت واحد باشد.
- `updateQuantity` مقدار را به stock محدود کند و با مقدار صفر آیتم را حذف کند.
- `removeItem` فقط آیتم هم‌کلید را حذف کند و `clearCart` همه را پاک کند.
- آیتم‌ها بعد از reload صفحه باقی بمانند (persist).

## ۶. Output File List — فایل‌های تغییرکرده

- `src/stores/cart.store.js` — جدید؛ state و اکشن‌های سبد خرید.
- `src/views/ProductDetailView.vue` — import استور و اتصال `addToCart`.
- `docs/contracts/cart-store.md` — این فایل.

## ۷. Anti-Patterns — اشتباهات رایج این feature

- نگه‌داشتن state سبد داخل view به‌جای استور.
- استفاده از index آرایه به‌عنوان کلید آیتم (با حذف/افزودن ناپایدار است).
- نادیده گرفتن رنگ در یکتایی آیتم و ادغام اشتباه رنگ‌های مختلف.
- ذخیره‌ی کل آبجکت محصول در آیتم و تورم بی‌دلیل state.
- فراخوانی API از داخل استور.
- اجازه‌دادن به quantity برای عبور از stock یا رسیدن به عدد منفی.
- استفاده از قیمت پایه‌ی تخفیف‌نخورده به‌عنوان قیمت نهایی قابل پرداخت، پس از آنکه semantics قیمت در پیاده‌سازی اصلاح شد.
