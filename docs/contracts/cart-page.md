# CONTRACT.md — ویژگی: صفحه سبد خرید (Cart Page)

## ۱. Context — تصمیم‌های نهایی‌شده (مرتبط با این feature)

- صفحه‌ی سبد خرید در مسیر `/cart` ساخته می‌شود و دو مرحله‌ی بعدی به‌صورت نمونه در `/cart/checkout` و `/cart/order-completed` قرار می‌گیرند.
- روت‌های این feature در `src/router/cart/index.js` نگهداری می‌شوند و در `src/router/index.js` ثبت می‌شوند.
- viewهای این feature در `src/views/cart/` قرار می‌گیرند.
- هدر، فوتر و توکن‌های رنگ/تایپوگرافی موجود پروژه بدون تغییر استفاده می‌شوند.
- منبع داده‌ی آیتم‌ها `src/stores/cart.store.js` است؛ تغییر تعداد و حذف آیتم فقط از طریق اکشن‌های همین استور انجام می‌شود.
- هر سه مسیر `/cart`، `/cart/checkout` و `/cart/order-completed` با `meta.requiresAuth` محافظت می‌شوند و زیر `DefaultLayout` قرار دارند تا هدر و فوتر مشترک را داشته باشند.
- صفحه کاملاً LTR و انگلیسی است.

## ۲. Task — چه چیزی ساخته شد (What only)

- یک shell مشترک برای هر سه مرحله‌ی سبد خرید شامل هدر، عنوان بزرگ و وسط‌چین `Cart`، تب‌های شماره‌دار و فوتر.
- سه تب `Shopping cart`، `Checkout details` و `Order completed` با دایره‌ی شماره (مشکی برای تب فعال و `#B1B5C3` برای غیرفعال) و خط زیر هر تب.
- چیدمان سه‌ستونی در دسکتاپ: جدول محصولات دو ستون و باکس خلاصه‌ی سفارش یک ستون.
- جدول محصولات با ستون‌های Product، Quantity، Price و Subtotal؛ تصویر محصول، عنوان، رنگ، دکمه‌ی Remove با آیکون X، کنترل تعداد مشابه صفحه‌ی جزئیات محصول، قیمت واحد و subtotal بولد.
- باکس `Cart summary` با حاشیه‌ی مشکی و شعاع ۶ پیکسل، سه گزینه‌ی ارسال به‌صورت radio، ردیف Subtotal، divider، Total بولد و دکمه‌ی Checkout.
- بخش `Have a coupon?` با عرض کوچک‌تر و چینش چپ، subtitle، فیلد با حاشیه‌ی `#6C7275`، آیکون کوپن و دکمه‌ی Apply بدون پس‌زمینه.
- صفحه‌های نمونه‌ی Checkout details و Order completed با متن ساده.

## ۳. Must / Must-Not — قوانین خاص این feature (فراتر از AGENT.md)

- Must: همه‌ی تغییرات تعداد و حذف محصول از اکشن‌های `cart.store.js` انجام شود.
- Must: تب فعال با نام روت مشخص شود، نه با index ثابت.
- Must: گزینه‌های ارسال radio واقعی و قابل انتخاب باشند و مبلغ ارسال در Total لحاظ شود.
- Must: روت‌های cart فقط در `src/router/cart/` تعریف شوند.
- Must: هر سه روت cart دارای `meta.requiresAuth` باشند و guest با حفظ مسیر مقصد به sign-in هدایت شوند.
- Must: viewهای cart فقط در `src/views/cart/` قرار بگیرند.
- Must-Not: منطق سبد یا تغییر مستقیم `item.quantity` در view تکرار نشود.
- Must-Not: فایل‌های خارج از محدوده‌ی این feature (هدر، فوتر، استور، صفحه‌های دیگر) تغییر نکنند.
- Must-Not: برای مرحله‌های ۲ و ۳ فرم یا منطق واقعی اضافه نشود؛ فقط نمونه‌ی متنی کافی است.

## ۴. Inputs — فایل‌های مرتبط + TL;DR

- `src/stores/cart.store.js` — state و اکشن‌های سبد خرید؛ منبع items و totalPrice.
- `src/components/Header.vue` — هدر مشترک پروژه.
- `src/components/Footer.vue` — فوتر مشترک پروژه.
- `src/assets/main.css` — توکن‌های رنگ و تایپوگرافی.
- `src/components/cart/CartPageShell.vue` — layout مشترک صفحه‌ی cart.
- `src/components/cart/CartTabs.vue` — تب‌های شماره‌دار و لینک‌های روتر.
- `src/components/cart/CartItemsTable.vue` — جدول محصولات.
- `src/components/cart/QuantityControl.vue` — کنترل کم/زیاد کردن تعداد.
- `src/components/cart/CartSummary.vue` — باکس خلاصه و گزینه‌های ارسال.
- `src/components/cart/CouponForm.vue` — بخش کد تخفیف.

## ۵. Acceptance Criteria — قابل تست

- `npm run build` موفق باشد.
- مسیر `/cart` صفحه‌ی سبد خرید را با عنوان `Cart`، سه تب و جدول محصولات نشان دهد.
- با کلیک روی تب‌ها، مسیر و تب فعال تغییر کند.
- کاربر مهمان با ورود مستقیم به `/cart` به sign-in هدایت شود و پس از ورود به `/cart` بازگردد.
- با تغییر تعداد، مقدار آیتم در `cart.store.js` و Total به‌روزرسانی شود.
- با کلیک روی Remove، آیتم از استور حذف شود.
- انتخاب هر گزینه‌ی ارسال، Total را با مبلغ همان گزینه محاسبه کند.
- بخش کوپن کوچک‌تر و در سمت چپ جدول/باکس خلاصه قرار بگیرد.
- صفحه در حالت خالی پیام مناسب نشان دهد.

## ۶. Output File List — فایل‌های تغییرکرده

- `src/router/cart/index.js` — جدید؛ روت‌های cart.
- `src/router/index.js` — ثبت روت‌های cart.
- `src/views/cart/CartView.vue` — جدید؛ صفحه‌ی سبد خرید.
- `src/views/cart/CartCheckoutView.vue` — جدید؛ نمونه‌ی مرحله‌ی Checkout details.
- `src/views/cart/CartOrderCompletedView.vue` — جدید؛ نمونه‌ی مرحله‌ی Order completed.
- `src/components/cart/CartPageShell.vue` — جدید؛ layout مشترک.
- `src/components/cart/CartTabs.vue` — جدید؛ تب‌ها.
- `src/components/cart/CartItemsTable.vue` — جدید؛ جدول محصولات.
- `src/components/cart/QuantityControl.vue` — جدید؛ کنترل تعداد.
- `src/components/cart/CartSummary.vue` — جدید؛ خلاصه‌ی سفارش.
- `src/components/cart/CouponForm.vue` — جدید؛ فرم کوپن.
- `docs/contracts/cart-page.md` — این فایل.

## ۷. Anti-Patterns — اشتباهات رایج این feature

- تغییر مستقیم `quantity` روی آیتم‌های استور از داخل view.
- استفاده از index به‌جای `item.key` در `v-for`.
- ساخت روت‌های cart خارج از `src/router/cart/`.
- قرار دادن viewهای cart بیرون از `src/views/cart/`.
- اضافه کردن صفحه یا فرم کامل برای مرحله‌های ۲ و ۳ بدون درخواست.
- تغییر هدر/فوتر یا فایل‌های خارج از محدوده‌ی feature.
