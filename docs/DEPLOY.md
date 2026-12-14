<div dir="rtl">

# راهنمای انتشار روی Vercel

۱. تغییرات را `push` کنید.
۲. در [vercel.com](https://vercel.com) با GitHub وارد شوید، **Add New → Project** را بزنید و ریپوی `Narvan_ensemble` را Import کنید.
۳. در **Environment Variables** این دو مقدار را از `.env.local` وارد کنید:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
۴. **Deploy** را بزنید.
۵. اگر دامنه‌ی اختصاصی دارید، آن را در **Settings → Domains** اضافه کنید و `NEXT_PUBLIC_SITE_URL` را برابر آدرس کامل آن بگذارید، سپس Redeploy کنید.

## بررسی پس از انتشار

- صفحه‌ی اصلی، اعضا، یک نوازنده و اجراها روی موبایل و دسکتاپ
- ورود به `/admin`، آپلود یک عکس و حذف یک مورد آزمایشی
- باز شدن `/sitemap.xml` و `/robots.txt`
- خاموش بودن ثبت‌نام عمومی در Supabase

## نکته‌ها

- کلید `secret` یا `service_role` را هیچ‌جا وارد نکنید.
- اگر فایل فونت هستی در مخزن نباشد، کلمه‌ی «نارون» با فونت Ray نمایش داده می‌شود.
- حداکثر حجم عکس نوازنده و پوستر ۴ مگابایت است.

</div>
