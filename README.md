<div align="center">

<img src="docs/assets/banner.svg" alt="نارون — ریشه در سختی، شاخه در امید؛ همچو نارون" width="100%">

<br>

![Phase](https://img.shields.io/badge/phase-2%20%E2%80%94%20backend-1B2A1F?style=for-the-badge&labelColor=F8F4E9)
![Next.js](https://img.shields.io/badge/Next.js-16-1B2A1F?style=for-the-badge&logo=nextdotjs&logoColor=F8F4E9)
![TypeScript](https://img.shields.io/badge/TypeScript-5-1B2A1F?style=for-the-badge&logo=typescript&logoColor=F8F4E9)
![Supabase](https://img.shields.io/badge/Supabase-ready-1B2A1F?style=for-the-badge&logo=supabase&logoColor=F8F4E9)
![RTL](https://img.shields.io/badge/RTL-Persian--first-1B2A1F?style=for-the-badge&labelColor=F8F4E9)

<img src="docs/assets/divider.svg" alt="" width="100%">

</div>

<div dir="rtl">

## ◈ درباره‌ی پروژه

**نارون** هویت دیجیتال رسمی یک گروه موسیقی سنتی ایرانی است؛ سایتی فارسی‌محور با رویکرد نشریه‌ی هنری، همراه با یک **پنل مدیریت محتوای کامل** که بدون دست‌زدن به کد، همه‌ی بخش‌های سایت را قابل ویرایش می‌کند.

مخاطبان اصلی: حامیان مالی، نهادهای فرهنگی، برگزارکنندگان رویداد و علاقه‌مندان به موسیقی.

> **ریشه در سختی،
> شاخه در امید؛
> همچو نارون**

<div align="center"><img src="docs/assets/divider.svg" alt="" width="100%"></div>

## ◈ تصاویر

<table dir="rtl">
<tr>
<td width="38%" align="center">
<img src="docs/assets/hero-preview.jpg" alt="عکس گروه نارون که در هیرو استفاده می‌شود" width="100%"><br>
<sub>عکس هیرو (دارایی اصلی پروژه)</sub>
</td>
<td width="62%" align="center">
<img src="docs/assets/logo-small.png" alt="لوگوی نارون" height="260"><br>
<sub>لوگوی نارون: ساز و شاخه‌ی برگ‌دار</sub>
</td>
</tr>
</table>

### نمایش مراحل ساخت

اسکرین‌شات‌ها در پایان هر فاز به‌روزرسانی می‌شوند.

| فاز | پیش‌نمایش |
|:--|:--|
| ۱ — سیستم طراحی | ⏳ *پس از پایان فاز ۱* |
| ۳ — سایت عمومی (دسکتاپ / موبایل) | ⏳ *پس از پایان فاز ۳* |
| ۴ — پنل مدیریت | ⏳ *پس از پایان فاز ۴* |

<div align="center"><img src="docs/assets/divider.svg" alt="" width="100%"></div>

## ◈ بخش‌های سایت

| صفحه | شرح |
|:--|:--|
| **صفحه‌ی اصلی** | هیرو سینمایی، معرفی گروه، هویت هنری، اعضای منتخب، اجراهای منتخب، حمایت و همکاری، تماس |
| **اعضا** | حضور بصری مستقل برای هر نوازنده، با چیدمان تحریریه‌ای |
| **آرشیو اجراها** | بایگانی گاه‌شمار با فیلتر سال و دسته، و آلبوم رسانه‌ی مستقل برای هر اجرا |
| **`/admin`** | مدیریت صفحه‌ی اصلی، اعضا، اجراها، کتابخانه‌ی رسانه و تنظیمات سراسری |

## ◈ ویژگی‌های کلیدی

- **فارسی‌محور از پایه:** `lang="fa"` و `dir="rtl"`، تایپوگرافی ویژه‌ی فارسی، نیم‌فاصله و ارقام فارسی
- **سیستم فونت قابل‌تنظیم:** فونت **Ray** به‌صورت محلی، با رجیستری مرکزی؛ فونت تیتر و متن مستقل از هم و قابل تغییر از پنل
- **آلبوم‌های مستقل:** هر عکس و ویدیو دقیقاً به یک اجرا (یا دسته‌ی عمومی گروه) وصل است؛ مخلوط‌شدن آلبوم‌ها در سطح دیتابیس غیرممکن است
- **بدون نیاز به بیلد مجدد:** تغییرات پنل بلافاصله روی سایت دیده می‌شود
- **انیمیشن هدفمند:** سبک، بدون کتابخانه‌ی سنگین، و با احترام به `prefers-reduced-motion`
- **امنیت:** احراز هویت Supabase، سیاست‌های RLS، بدون ثبت‌نام عمومی، بدون افشای کلیدهای حساس
- **قابل‌حمل:** فرانت‌اند، دیتابیس، احراز هویت و فایل‌ها از هم مستقل‌اند؛ وابستگی غیرضروری به Vercel ندارد

<div align="center"><img src="docs/assets/divider.svg" alt="" width="100%"></div>

## ◈ معماری

```mermaid
flowchart LR
  V([بازدیدکننده]) --> W[Next.js + TypeScript]
  A([مدیر سایت]) --> P["/admin"]
  P --> W
  W -->|فقط خواندن محتوای منتشرشده| DB[(Supabase PostgreSQL)]
  P -->|احراز هویت| AU[Supabase Auth]
  P -->|آپلود تصاویر| ST[(Supabase Storage)]
  DB --- RLS{{RLS}}
  W -.->|ویدیوهای حجیم| EXT[میزبان ویدیوی خارجی]
```

### مدل داده (پیش‌نویس)

```mermaid
erDiagram
  performance_categories ||--o{ performances : "دسته‌بندی"
  performances ||--o{ media_items : "آلبوم اجرا"
  media_categories ||--o{ media_items : "نوع رسانه"
  members }o--o{ home_sections : "اعضای منتخب"
  site_settings {
    text heading_font
    text body_font
    text seo_defaults
  }
  media_items {
    uuid performance_id "می‌تواند خالی باشد = رسانه‌ی عمومی گروه"
    text kind "photo | video_link"
    int  sort_order
  }
```

> این‌ها طراحی اولیه‌اند و در فاز ۲ نهایی و با مایگریشن پیاده‌سازی می‌شوند.

## ◈ نقشه‌ی راه

| فاز | عنوان | وضعیت |
|:--:|:--|:--:|
| ۰ | بررسی و برنامه‌ریزی | ✅ انجام شد |
| ۱ | پایه‌ی پروژه و سیستم طراحی | ✅ |
| ۲ | Supabase: دیتابیس، احراز هویت، ذخیره‌سازی | ✅ |
| ۳ | سایت عمومی | ⏳ |
| ۴ | پنل مدیریت | ⏳ |
| ۵ | یکپارچه‌سازی و صیقل بصری | ⏳ |
| ۶ | تست، امنیت و بهینه‌سازی | ⏳ |
| ۷ | دیپلوی نهایی روی Vercel | ⏳ |

## ◈ هویت بصری

- **پالت:** کرم گرم `#F8F4E9` و سبز بسیار تیره `#1B2A1F`، برگرفته از لوگو؛ به‌همراه یک رنگ تأکید کم‌مصرف از کاشی‌های عکس هیرو
- **تایپوگرافی:** خانواده‌ی **Ray** در ۷ وزن
- **جهت هنری:** مینیمالیسم تحریریه‌ای، فضای سفید سخاوتمندانه، تصویر سینمایی، بدون تزئینات کلیشه‌ای

## ◈ اجرای محلی

```powershell
npm install
npm run dev
```

سپس `http://localhost:3000` را باز کنید. برای Supabase: فایل `.env.example` را به `.env.local` کپی و پر کنید، SQL داخل `supabase/migrations` را اجرا کنید و سپس `npm run test:db` و `npm run check:backend` را بزنید.

## ◈ امنیت

کلید `service-role` و هر رمز یا توکنی هرگز در مخزن قرار نمی‌گیرد. تنظیمات از طریق متغیرهای محیطی و فایل `.env.example` (فقط نام و مقدار نمونه) مدیریت می‌شود.

<div align="center"><img src="docs/assets/divider.svg" alt="" width="100%"></div>

<p align="center">
طراحی و توسعه: <b>حسام پیوندی</b><br>
<sub>این README با هر فاز به‌روزرسانی می‌شود.</sub>
</p>

</div>
