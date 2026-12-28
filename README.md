<div align="center">

<img src="docs/assets/banner.svg" alt="نارون — ریشه در سختی، شاخه در امید؛ همچو نارون" width="100%">

<br><br>

[![Live](https://img.shields.io/badge/%E2%97%8F%20Live-narvan--ensemble.vercel.app-8C6A47?style=for-the-badge&labelColor=1B2A1F)](https://narvan-ensemble.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js-16-1B2A1F?style=flat-square&logo=nextdotjs&logoColor=F8F4E9)
![React](https://img.shields.io/badge/React-19-1B2A1F?style=flat-square&logo=react&logoColor=F8F4E9)
![TypeScript](https://img.shields.io/badge/TypeScript-5-1B2A1F?style=flat-square&logo=typescript&logoColor=F8F4E9)
![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%C2%B7%20Auth%20%C2%B7%20Storage-1B2A1F?style=flat-square&logo=supabase&logoColor=F8F4E9)
![Vercel](https://img.shields.io/badge/Vercel-Hobby-1B2A1F?style=flat-square&logo=vercel&logoColor=F8F4E9)
![RTL](https://img.shields.io/badge/RTL-Persian--first-1F6F73?style=flat-square)

<br>

<img src="docs/assets/divider.svg" alt="" width="45%">

</div>

<div dir="rtl">

<p align="center">
<a href="#about">درباره</a> ·
<a href="#shots">تصاویر</a> ·
<a href="#features">امکانات</a> ·
<a href="#admin">پنل مدیریت</a> ·
<a href="#analytics">آمار</a> ·
<a href="#arch">معماری</a> ·
<a href="#speed">سرعت و مصرف</a> ·
<a href="#security">امنیت</a> ·
<a href="#run">راه‌اندازی</a> ·
<a href="#roadmap">نقشه‌ی راه</a>
</p>

<a name="about"></a>
<p align="center"><img src="docs/assets/h-about.svg" alt="درباره‌ی پروژه" width="100%"></p>

**نارون** وب‌سایت رسمی یک گروه موسیقی سنتی ایرانی است: سایتی فارسی و راست‌چین با حال‌وهوای نشریه‌ی هنری، همراه با **پنل مدیریت** کامل و **سامانه‌ی آمار اختصاصی**. محتوای سایت بدون دست‌زدن به کد ویرایش می‌شود و بلافاصله منتشر می‌شود.

مخاطبان اصلی: علاقه‌مندان موسیقی، برگزارکنندگان رویداد، نهادهای فرهنگی و حامیان.

> **ریشه در سختی، شاخه در امید؛ همچو نارون**

<a name="shots"></a>
<p align="center"><img src="docs/assets/h-shots.svg" alt="تصاویر" width="100%"></p>

<p align="center"><img src="docs/assets/screen-home.jpg" alt="صفحه‌ی اصلی در دسکتاپ و موبایل" width="100%"></p>
<p align="center"><img src="docs/assets/screen-pages.jpg" alt="آرشیو اجراها و صفحه‌ی ۴۰۴" width="100%"></p>
<p align="center"><sub>صفحه‌ی اصلی، آرشیو اجراها و صفحه‌ی ۴۰۴ (با داده‌ی نمونه)</sub></p>

<a name="features"></a>
<p align="center"><img src="docs/assets/h-features.svg" alt="ویژگی‌های کلیدی" width="100%"></p>

| | |
|:--|:--|
| 🎼 **اعضا** | صفحه‌ی مستقل برای هر نوازنده با نشانی تمیز مثل `/members/hesam-peyvandi` |
| 🎭 **اجراها** | آرشیو گاه‌شمار با فیلتر سال و دسته؛ آلبوم عکس و ویدیوی جدا برای هر اجرا |
| ⏳ **اجرای پیشِ رو** | بخشی مینیمال با شمارش معکوس و لینک بلیت |
| 🎬 **ویدیو** | امبد از آپارات؛ فایل ویدیو روی سرور سایت قرار نمی‌گیرد |
| 🌿 **فارسی‌محور** | `lang="fa"`، `dir="rtl"`، تاریخ شمسی، ارقام فارسی و فونت‌های محلی Ray و هستی |
| ✨ **حرکت** | انیمیشن سبک بدون کتابخانه‌ی سنگین، با احترام به `prefers-reduced-motion` |
| 🔎 **سئو** | `sitemap.xml`، `robots.txt`، داده‌ی ساختاریافته (`Person`، `MusicEvent`) و `llms.txt` |
| 📱 **واکنش‌گرا** | طراحی‌شده برای موبایل و دسکتاپ |

<p align="center"><img src="docs/assets/h-parts.svg" alt="بخش‌های سایت" width="100%"></p>

| مسیر | شرح |
|:--|:--|
| `/` | هیرو، معرفی، اعضای منتخب، اجرای پیشِ رو، اجراهای منتخب، حمایت و همکاری، تماس |
| `/members` و `/members/[slug]` | گروه و صفحه‌ی هر عضو |
| `/performances` و `/performances/[slug]` | آرشیو و صفحه‌ی هر اجرا |
| `/admin` | پنل مدیریت |
| `/admin/analytics` | داشبورد آمار |

<a name="admin"></a>
<p align="center"><img src="docs/assets/h-admin.svg" alt="پنل مدیریت" width="100%"></p>

<p align="center"><img src="docs/assets/flow.svg" alt="تغییرات پنل بدون بیلد مجدد در سایت دیده می‌شود" width="100%"></p>

- مدیریت **اعضا، اجراها، اجراهای پیشِ رو، دسته‌ها، بخش‌های صفحه‌ی اصلی و تنظیمات سایت**
- مرتب‌سازی اعضا و بخش‌ها با **کشیدن و رها کردن**
- انتخاب تاریخ با **تقویم شمسی**
- آپلود چندتایی عکس گالری، مستقیم به Supabase Storage
- پیش‌نویس و انتشار، و انتخاب موارد صفحه‌ی اصلی
- تنظیم لوگو، آیکون، راه‌های تماس و وزن فونت‌ها

| نوع فایل | سقف حجم |
|:--|:--|
| عکس گالری و عکس‌های تنظیمات | ۱۰ مگابایت |
| عکس نوازنده و پوستر | ۴ مگابایت |

قالب‌های مجاز: JPG، PNG و WebP.

<a name="analytics"></a>
<p align="center"><img src="docs/assets/h-stats.svg" alt="آمار بازدید" width="100%"></p>

آمار داخل خود پروژه است: **بدون سرویس بیرونی، بدون کوکی و بدون ذخیره‌ی IP**.

| گروه | گزارش‌ها |
|:--|:--|
| **مرور** | بازدیدکننده، بازدید، ماندن، خروج تک‌صفحه‌ای، مقایسه با دوره‌ی قبل، نقشه‌ی ساعت‌های شلوغ، افراد آنلاین |
| **منبع ورود** | گوگل، شبکه‌های اجتماعی، ارجاع‌دهنده‌ها و کمپین‌های UTM، همراه لینک‌ساز |
| **مخاطب** | دستگاه و مدل آن، سیستم‌عامل، مرورگر، کشور و شهر، زبان، اندازه‌ی صفحه |
| **رفتار** | صفحه‌های ورود و خروج، مسیرهای پرتکرار، کلیک‌ها، عمق اسکرول |
| **کیفیت** | Web Vitals، خطاهای مرورگر و آدرس‌های ۴۰۴ |

```mermaid
sequenceDiagram
  participant B as مرورگر
  participant A as ‎/api/collect
  participant D as Postgres
  Note over B: ردیاب بعد از بارگذاری کامل صفحه دانلود می‌شود
  B->>A: دسته‌ای از رویدادها (sendBeacon)
  A->>A: حذف ربات‌ها و بازدید مدیر
  A->>D: track()
  D->>D: هش روزانه = نمک + IP + مرورگر
  Note over D: IP ذخیره نمی‌شود
```

- شناسه‌ی بازدیدکننده هر روز عوض می‌شود و نمک‌های قدیمی پاک می‌شوند.
- درخواست‌های دارای **Global Privacy Control** ثبت نمی‌شوند.
- برای جلوگیری از سوءاستفاده، تعداد رویداد هر بازدیدکننده و کل روز سقف دارد.
- رویدادهای قدیمی‌تر از ۱۸۰ روز به‌تدریج پاک می‌شوند.
- مدل دقیق دستگاه فقط در برخی مرورگرها (مثل کروم اندروید) معلوم است و مکان تقریبی است، به‌ویژه با VPN.

<a name="arch"></a>
<p align="center"><img src="docs/assets/h-arch.svg" alt="معماری" width="100%"></p>

```mermaid
flowchart LR
  V([بازدیدکننده]) --> N[Next.js روی Vercel]
  M([مدیر]) --> P["/admin"] --> N
  N -->|محتوای منتشرشده| DB[(Postgres + RLS)]
  P -->|ورود| AU[Supabase Auth]
  P -->|آپلود تصویر| ST[(Storage)]
  N -.->|امبد| AP[آپارات]
  N -->|رویدادهای آمار| DB
  GH([GitHub Actions و Vercel Cron]) -->|keepalive| N
```

```mermaid
erDiagram
  performance_categories |o--o{ performances : "دسته"
  performances |o--o{ media_items : "آلبوم"
  media_categories |o--o{ media_items : "نوع"
  members {
    text slug
    bool is_published
    bool is_featured
  }
  performances {
    text slug
    date performed_on
  }
  media_items {
    text kind "photo یا video_link"
  }
```

<div dir="ltr">

```text
src/
├─ app/
│  ├─ (site)/          صفحه‌های عمومی
│  ├─ admin/           پنل مدیریت و آمار
│  └─ api/             collect · csp-report · keepalive
├─ components/         اجزای سایت و پنل
├─ lib/                داده، اکشن‌ها، آمار، فونت‌ها
├─ styles/             globals.css · admin.css
└─ proxy.ts            تازه‌سازی نشست در مسیرهای /admin
supabase/
├─ migrations/         0001 → 0007
├─ tests/              آزمون مایگریشن و RLS
└─ seed.sql            داده‌ی نمونه
```

</div>

<a name="speed"></a>
<p align="center"><img src="docs/assets/h-speed.svg" alt="سرعت و مصرف" width="100%"></p>

هدف ثابت پروژه: **امتیاز ۱۰۰ در PageSpeed** و کمترین مصرف از سهمیه‌ی رایگان Vercel.

- خواندن‌های عمومی دیتابیس **۵ دقیقه کش** می‌شوند و با هر ذخیره در پنل فوراً تازه می‌شوند.
- صفحه‌ی اصلی و فهرست اعضا استاتیک (ISR) هستند. صفحه‌ی هر عضو، آرشیو و صفحه‌ی هر اجرا فعلاً پویا رندر می‌شوند.
- رویدادهای آمار **دسته‌ای** ارسال می‌شوند.
- فونت‌های محلی، تصویرهای AVIF و WebP با کش بلندمدت، و حذف polyfillهای غیرضروری.
- فونت‌های حیاتی `font-display: block` دارند تا متن با فونت پیش‌فرض چشمک نزند.

> [!TIP]
> اگر مصرف Vercel نگران‌کننده شد، با `NEXT_PUBLIC_ANALYTICS=off` و یک Redeploy آمار خاموش می‌شود.

<a name="security"></a>
<p align="center"><img src="docs/assets/h-sec.svg" alt="امنیت" width="100%"></p>

| لایه | محافظت |
|:--|:--|
| **دیتابیس** | RLS روی جدول‌ها؛ ناشناس فقط محتوای منتشرشده را می‌خواند |
| **مدیر** | Supabase Auth به‌همراه جدول `admins`؛ ثبت‌نام عمومی باید خاموش باشد |
| **ورود** | مسدود شدن ۱۵ دقیقه‌ای پس از ۵ تلاش ناموفق از یک IP |
| **مرورگر** | CSP، COOP، `X-Frame-Options`، `nosniff` و Permissions-Policy |
| **رصد** | سیاست CSP سخت‌گیرانه‌تر در حالت Report-Only با گزارش به `/api/csp-report` |
| **آمار** | جدول‌ها دسترسی مستقیم ندارند و گزارش فقط برای مدیر است |

> [!CAUTION]
> کلید `service_role` یا `secret` را هرگز در مخزن، `.env` عمومی یا Vercel قرار ندهید. پروژه به آن نیازی ندارد.

<a name="run"></a>
<p align="center"><img src="docs/assets/h-run.svg" alt="اجرای محلی" width="100%"></p>

**پیش‌نیاز:** Node.js نسخه‌ی ۲۲ یا بالاتر و یک پروژه‌ی [Supabase](https://supabase.com).

### ۱. دریافت و نصب

<div dir="ltr">

```powershell
git clone https://github.com/HesamPeyvandi/Narvan_ensemble.git
cd Narvan_ensemble
npm ci
Copy-Item .env.example .env.local
```

</div>

### ۲. متغیرهای محیطی

| نام | لازم؟ | کاربرد |
|:--|:--:|:--|
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ | نشانی پروژه‌ی Supabase |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | ✅ | کلید عمومی (publishable) |
| `NEXT_PUBLIC_SITE_URL` | دامنه‌ی اختصاصی | نشانی کامل سایت برای سئو |
| `CRON_SECRET` | توصیه می‌شود | محافظت از `/api/keepalive`؛ بدون آن، مسیر باز است |
| `NEXT_PUBLIC_ANALYTICS` | خیر | مقدار `off` آمار را خاموش می‌کند |

### ۳. دیتابیس

در **SQL Editor** سوپابیس، فایل‌های `supabase/migrations` را **به ترتیب شماره** اجرا کنید:

| فایل | کار |
|:--|:--|
| `0001_init` | جدول‌ها، RLS و باکت تصاویر |
| `0002_upcoming` | اجراهای پیشِ رو |
| `0003_login_throttle` | محدودیت تلاش ورود |
| `0004_member_slug` | نشانی تمیز اعضا |
| `0005_analytics` | آمار بازدید |
| `0006_analytics_devices` | مدل و نسخه‌ی دستگاه |
| `0007_analytics_online` | اصلاح شمارش آنلاین‌ها |

سپس در صورت تمایل `supabase/seed.sql` را برای داده‌ی نمونه اجرا کنید.

### ۴. ساخت مدیر

۱. در **Authentication → Users** یک کاربر بسازید.<br>
۲. ثبت‌نام عمومی را خاموش کنید.<br>
۳. این دستور را با ایمیل خودتان اجرا کنید:

<div dir="ltr">

```sql
insert into public.admins (user_id)
select id from auth.users where email = 'you@example.com';
```

</div>

### ۵. اجرا

<div dir="ltr">

```powershell
npm run dev
```

</div>

سایت در `http://localhost:3000` و پنل در `http://localhost:3000/admin` است.

### دستورها

| دستور | کار |
|:--|:--|
| `npm run dev` | سرور توسعه |
| `npm run build` | ساخت نسخه‌ی انتشار |
| `npm start` | اجرای نسخه‌ی ساخته‌شده |
| `npm run typecheck` | بررسی تایپ‌ها |
| `npm test` | آزمون آپارات، مایگریشن‌ها، RLS و آمار (روی Postgres درون‌حافظه‌ای) |
| `npm run test:db` | فقط آزمون دیتابیس |

### انتشار

راهنمای قدم‌به‌قدم Vercel در [`docs/DEPLOY.md`](docs/DEPLOY.md) است.

> [!IMPORTANT]
> اگر نسخه‌ی تازه مایگریشن دارد، **اول SQL را اجرا کنید و بعد کد را منتشر کنید.** مایگریشن‌های قبلی را ویرایش نکنید؛ فایلی با شماره‌ی بعدی بسازید.

برای اینکه پروژه‌ی رایگان Supabase از بی‌فعالیتی متوقف نشود، GitHub Actions هر ۶ ساعت و Vercel Cron روزی یک بار `/api/keepalive` را صدا می‌زنند. مقدار `CRON_SECRET` را هم در Vercel و هم در **GitHub Secrets** بگذارید. برای دامنه‌ی دیگر، متغیر `SITE_URL` را در GitHub تعریف کنید.

### رفع مشکل

<details>
<summary><b>گزارش آمار «در دسترس نیست» یا آنلاین‌ها اشتباه‌اند</b></summary>
<br>

مایگریشن‌های `0005` تا `0007` را بررسی کنید.

</details>

<details>
<summary><b>بازدید خودم شمرده نمی‌شود</b></summary>
<br>

درست است؛ مرورگری که مدیر در آن وارد شده شمرده نمی‌شود.

</details>

<details>
<summary><b>به‌جای محتوای من داده‌ی نمونه دیده می‌شود</b></summary>
<br>

وقتی دیتابیس در دسترس نیست یا مورد منتشرشده‌ای ندارد، داده‌ی نمونه نمایش داده می‌شود. متغیرهای محیطی و گزینه‌ی «منتشر شود» را بررسی کنید.

</details>

<details>
<summary><b>هنگام <code>git push</code> خطای 403 می‌گیرم (ویندوز)</b></summary>
<br>

معمولاً ورود ذخیره‌شده‌ی حساب دیگری در **Windows Credential Manager** علت آن است؛ آن را حذف کنید و دوباره وارد شوید.

</details>

<p align="center"><img src="docs/assets/h-style.svg" alt="هویت بصری" width="100%"></p>

| رنگ | کد | نقش |
|:--|:--|:--|
| ![](https://img.shields.io/badge/%20%20%20%20-F8F4E9?style=flat-square) کرم | `#F8F4E9` | زمینه |
| ![](https://img.shields.io/badge/%20%20%20%20-1B2A1F?style=flat-square) سبز تیره | `#1B2A1F` | متن و سطح‌های تیره |
| ![](https://img.shields.io/badge/%20%20%20%20-1F6F73?style=flat-square) فیروزه‌ای | `#1F6F73` | تأکید کاشی |
| ![](https://img.shields.io/badge/%20%20%20%20-B98F66?style=flat-square) آجری | `#B98F66` | تزئینات و قاب‌ها |

تزئینات سنتی ایرانی، قاب طاقی برگرفته از سردر داخل عکس گروه، تیترهای Ray و نام «نارون» با فونت هستی.

<a name="roadmap"></a>
<p align="center"><img src="docs/assets/h-road.svg" alt="نقشه‌ی راه" width="100%"></p>

- [x] سایت عمومی و پنل مدیریت
- [x] امنیت، دسترس‌پذیری، سئو و انتشار
- [x] آمار بازدید اختصاصی
- [ ] کش ISR برای صفحه‌ی هر عضو و هر اجرا
- [ ] اعمال کامل CSP سخت‌گیرانه
- [ ] خروجی Excel و داده‌ی Search Console در پنل
- [ ] پخش‌کننده‌ی صوتی و صفحه‌ی دعوت به اجرا
- [ ] آزمون‌های سرتاسری در مخزن

<div align="center"><br><img src="docs/assets/divider.svg" alt="" width="45%"></div>

<p align="center">
طراحی و توسعه: <a href="https://github.com/HesamPeyvandi"><b>حسام پیوندی</b></a><br>
<sub>ساخته‌شده برای گروه موسیقی نارون 🌿</sub>
</p>

</div>
