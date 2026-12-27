"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// تازه‌سازی خودکار هر یک دقیقه (فقط وقتی تب باز و دیده می‌شود)
export function AutoRefresh() {
  const router = useRouter();
  useEffect(() => {
    const t = setInterval(() => { if (document.visibilityState === "visible") router.refresh(); }, 60_000);
    return () => clearInterval(t);
  }, [router]);
  return null;
}

export function UtmBuilder({ site }: { site: string }) {
  const [page, setPage] = useState("/");
  const [source, setSource] = useState("instagram");
  const [campaign, setCampaign] = useState("");
  const [copied, setCopied] = useState(false);
  const q = new URLSearchParams({ utm_source: source, utm_medium: "social", ...(campaign.trim() ? { utm_campaign: campaign.trim().replace(/\s+/g, "-") } : {}) });
  const link = `${site.replace(/\/$/, "")}${page}?${q}`;
  return (
    <div className="an-utm">
      <label className="field">کجا می‌گذاری؟
        <select value={source} onChange={(e) => { setSource(e.target.value); setCopied(false); }}>
          <option value="instagram">اینستاگرام</option><option value="telegram">تلگرام</option><option value="whatsapp">واتساپ</option><option value="poster">پوستر / QR</option>
        </select>
      </label>
      <label className="field">به کدام صفحه برسد؟
        <select value={page} onChange={(e) => { setPage(e.target.value); setCopied(false); }}>
          <option value="/">صفحه‌ی اصلی</option><option value="/performances">آرشیو اجراها</option><option value="/members">اعضا</option>
        </select>
      </label>
      <label className="field">نام کمپین (اختیاری)
        <input value={campaign} dir="ltr" placeholder="winter-concert" onChange={(e) => { setCampaign(e.target.value); setCopied(false); }} />
      </label>
      <code dir="ltr">{link}</code>
      <button type="button" className="btn" onClick={async () => { await navigator.clipboard?.writeText(link); setCopied(true); }}>{copied ? "کپی شد ✓" : "کپی لینک"}</button>
    </div>
  );
}
