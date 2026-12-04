import { Button } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, CreditCard } from "lucide-react";
import { Page } from "@/components/site/Layout";
import { useStore } from "@/lib/store";
import { toman } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "تکمیل خرید | مانیسا" }, { name: "description", content: "تکمیل سفارش و پرداخت" }, { property: "og:title", content: "تکمیل خرید" }, { property: "og:description", content: "پرداخت سفارش مانیسا" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Checkout,
});

function Checkout() {
  const { total, lines, clear } = useStore();
  const [done, setDone] = useState(false);
  if (done) return (
    <Page><div className="mx-auto mt-16 max-w-lg rounded-[2.5rem] bg-card p-12 text-center">
      <CheckCircle2 className="mx-auto size-16 text-teal" />
      <h1 className="mt-4 text-3xl font-black">پرداخت موفق بود</h1>
      <p className="mt-3 text-muted-foreground">سفارش شما با شماره <b>MN-۱۴۰۵۱۲</b> ثبت شد. (نسخه نمایشی)</p>
      <Link to="/" className="mt-8 inline-flex h-12 items-center rounded-2xl bg-primary px-6 font-bold text-primary-foreground">بازگشت به خانه</Link>
    </div></Page>
  );
  return (
    <Page>
      <section className="mx-auto grid max-w-5xl gap-6 px-6 pt-12 lg:grid-cols-[1fr_340px]">
        <form className="rounded-[2rem] bg-card p-8" onSubmit={(e) => { e.preventDefault(); clear(); setDone(true); }}>
          <h1 className="text-3xl font-black">اطلاعات ارسال</h1>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="space-y-2"><Label htmlFor="n">نام و نام خانوادگی</Label><Input id="n" required className="h-12 rounded-xl" /></div>
            <div className="space-y-2"><Label htmlFor="m">شماره موبایل</Label><Input id="m" required dir="ltr" placeholder="09xxxxxxxxx" className="h-12 rounded-xl" /></div>
            <div className="space-y-2 sm:col-span-2"><Label htmlFor="a">آدرس کامل</Label><Input id="a" required className="h-12 rounded-xl" /></div>
            <div className="space-y-2"><Label htmlFor="p">کد پستی</Label><Input id="p" dir="ltr" className="h-12 rounded-xl" /></div>
          </div>
          <h2 className="mt-8 text-xl font-black">روش پرداخت</h2>
          <div className="mt-4 flex items-center gap-3 rounded-2xl border-2 border-accent bg-secondary p-4"><CreditCard className="size-6 text-accent" /><div><div className="font-bold">پرداخت اینترنتی</div><div className="text-sm text-muted-foreground">با تمامی کارت‌های عضو شتاب</div></div></div>
          <Button variant="presentation" disabled={lines.length === 0} className="mt-8 h-14 w-full rounded-2xl bg-primary font-bold text-primary-foreground hover:bg-accent disabled:opacity-50">پرداخت {toman(total)}</Button>
        </form>
        <aside className="h-fit space-y-3 rounded-[2rem] bg-card p-6">
          <h3 className="font-black">خلاصه سفارش</h3>
          {lines.map((l) => <div key={l.slug} className="flex justify-between text-sm"><span>{l.product.name} × {l.qty.toLocaleString("fa-IR")}</span><span>{toman(l.qty * l.product.price)}</span></div>)}
          <div className="flex justify-between border-t border-border pt-3 font-black"><span>جمع</span><span>{toman(total)}</span></div>
        </aside>
      </section>
    </Page>
  );
}
