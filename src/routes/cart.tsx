import { Button } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Page } from "@/components/site/Layout";
import { useStore } from "@/lib/store";
import { toman, fa } from "@/lib/data";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "سبد خرید | مانیسا" }, { name: "description", content: "سبد خرید شما در فروشگاه مانیسا" }, { property: "og:title", content: "سبد خرید" }, { property: "og:description", content: "سبد خرید مانیسا" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Cart,
});

function Cart() {
  const { lines, total, setQty } = useStore();
  return (
    <Page>
      <section className="mx-auto max-w-7xl px-6 pt-12">
        <h1 className="text-4xl font-black">سبد خرید</h1>
        {lines.length === 0 ? (
          <div className="mt-10 rounded-[2.5rem] bg-card py-24 text-center">
            <ShoppingBag className="mx-auto size-14 text-muted-foreground" />
            <p className="mt-4 text-xl font-bold">سبد خرید شما خالی است</p>
            <Link to="/products" className="mt-6 inline-flex h-12 items-center rounded-2xl bg-primary px-6 font-bold text-primary-foreground">رفتن به فروشگاه</Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_380px]">
            <div className="space-y-4">
              {lines.map((l) => (
                <div key={l.slug} className="grid grid-cols-[64px_minmax(0,1fr)] sm:grid-cols-[80px_minmax(0,1fr)_auto] items-center gap-4 rounded-[2rem] bg-card p-4">
                  <img src={l.product.image} alt="" className="size-16 rounded-2xl object-cover sm:size-20" />
                  <div className="min-w-0"><div className="font-extrabold">{l.product.name}</div><div className="mt-1 text-sm text-muted-foreground">{toman(l.product.price)}</div></div>
                  <div className="col-span-2 flex w-fit items-center gap-2 rounded-2xl bg-muted p-1 sm:col-span-1">
                    <Button variant="presentation" onClick={() => setQty(l.slug, l.qty + 1)} className="grid size-9 place-items-center rounded-xl bg-card" aria-label="افزایش"><Plus className="size-4" /></Button>
                    <span className="w-6 text-center font-bold">{fa(l.qty)}</span>
                    <Button variant="presentation" onClick={() => setQty(l.slug, l.qty - 1)} className="grid size-9 place-items-center rounded-xl bg-card" aria-label="کاهش">{l.qty === 1 ? <Trash2 className="size-4 text-destructive" /> : <Minus className="size-4" />}</Button>
                  </div>
                </div>
              ))}
            </div>
            <aside className="h-fit rounded-[2rem] bg-card p-6">
              <div className="flex justify-between text-muted-foreground"><span>جمع کالاها</span><span>{toman(total)}</span></div>
              <div className="mt-3 flex justify-between text-muted-foreground"><span>هزینه ارسال</span><span>رایگان</span></div>
              <div className="mt-5 flex flex-wrap justify-between gap-3 border-t border-border pt-5 text-lg font-black"><span>مبلغ قابل پرداخت</span><span>{toman(total)}</span></div>
              <Link to="/checkout" className="mt-6 flex h-14 items-center justify-center rounded-2xl bg-primary font-bold text-primary-foreground hover:bg-accent">ادامه و پرداخت</Link>
            </aside>
          </div>
        )}
      </section>
    </Page>
  );
}
