-- داده‌ی نمونه؛ اجرای دوباره چیزی را تکرار نمی‌کند. همه از پنل قابل ویرایش و حذف است.
insert into public.members (full_name, slug, instrument, bio, sort_order, is_published, is_featured)
select v.n, v.s, v.i, v.b, v.o, true, true from (values
  ('حسام پیوندی','hesam-peyvandi','سنتور','نوازنده‌ی سنتور در گروه نارون',1),
  ('نگین زحمتکش','negin-zahmatkesh','کمانچه','نوازنده‌ی کمانچه در گروه نارون',2),
  ('زهرا قزوینی','zahra-ghazvini','سه‌تار و نی','نوازنده‌ی سه‌تار و نی در گروه نارون',3),
  ('عماد عامری','emad-ameri','تار','نوازنده‌ی تار در گروه نارون',4),
  ('پریا دامغانیان','paria-damghanian','تنبک','نوازنده‌ی تنبک در گروه نارون',5),
  ('سبحان قزوینی‌نژاد','sobhan-ghazvininejad','عود','نوازنده‌ی عود در گروه نارون',6),
  ('میثم سبحانی','meysam-sobhani','خواننده','خواننده‌ی گروه نارون',7)
) as v(n,s,i,b,o) where not exists (select 1 from public.members m where m.full_name = v.n);

insert into public.performances (slug, title, performed_on, venue, city, description, is_published, is_featured) values
  ('sample-roots','اجرای نمونه: ریشه‌ها','2026-02-20','[محل اجرا]','[شهر]','[متن نمونه] شبی با تصنیف‌ها و قطعه‌های موسیقی ایرانی.',true,true),
  ('sample-branches','اجرای نمونه: شاخه‌ها','2025-10-10','[محل اجرا]','[شهر]','[متن نمونه] هم‌نوازی سازهای زهی، بادی و کوبه‌ای.',true,true)
on conflict (slug) do nothing;

update public.home_sections set content = content || v.c::jsonb from (values
  ('intro','{"text":"نارون گروه موسیقی سنتی ایرانی است؛ هم‌نشینی سنتور، کمانچه، تار، سه‌تار، نی، عود، تنبک و آواز."}'),
  ('sponsorship','{"text":"[متن نمونه] برای همراهی و حمایت از اجراهای نارون با ما در تماس باشید."}'),
  ('contact','{"text":"[متن نمونه] برای دعوت به اجرا و همکاری پیام بدهید."}')
) as v(k,c) where key = v.k and not content ? 'text';
