import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Eye } from "lucide-react";
import { AdminHeading, adminHead } from "@/components/admin/Shared";
import { fa, toman } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
export const Route = createFileRoute("/admin/orders")({ head: () => adminHead("سفارش‌ها"), component: Orders });
function Orders() {
  const list = [{ n: "سارا احمدی", price: 4800000, status: "در حال آماده‌سازی" }, { n: "علی رضایی", price: 7450000, status: "ارسال شده" }, { n: "محمد کریمی", price: 7900000, status: "پرداخت شده" }, { n: "نرگس جعفری", price: 2650000, status: "در انتظار پرداخت" }];
  const [selected, setSelected] = useState<number | null>(null);
  const order = selected === null ? null : list[selected];
  return <><AdminHeading title="سفارش‌ها" text="پیگیری خریدها و وضعیت ارسال" /><div className="overflow-x-auto"><table className="w-full min-w-[640px] text-right text-sm"><thead className="bg-muted text-muted-foreground"><tr>{["سفارش", "مشتری", "مبلغ", "تاریخ", "وضعیت", "جزئیات"].map((t) => <th key={t} className="p-4 font-medium">{t}</th>)}</tr></thead><tbody>{list.map((o, i) => <tr key={o.n} className="border-b border-border"><td className="p-4 font-bold">MN-{fa(140512 + i)}</td><td className="p-4">{o.n}</td><td className="p-4 font-bold">{toman(o.price)}</td><td className="p-4 text-muted-foreground">۱۲ آذر ۱۴۰۵</td><td className="p-4"><span className="whitespace-nowrap rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">{o.status}</span></td><td className="p-4"><Button variant="ghost" size="icon" aria-label={`جزئیات سفارش ${o.n}`} onClick={() => setSelected(i)}><Eye /></Button></td></tr>)}</tbody></table></div><Dialog open={order !== null && order !== undefined} onOpenChange={() => setSelected(null)}><DialogContent><DialogHeader><DialogTitle>جزئیات سفارش</DialogTitle></DialogHeader>{order && <div className="space-y-4"><p className="font-bold">{order.n}</p><p className="text-muted-foreground">تهران، خیابان ولیعصر، پلاک ۲۴</p><div className="flex justify-between border-y border-border py-4"><span>کلید هوشمند مانیسا</span><b>{toman(order.price)}</b></div><label className="block text-sm">وضعیت سفارش<select className="mt-2 h-11 w-full rounded-xl border border-input bg-background px-3" defaultValue={order.status}>{["در انتظار پرداخت", "پرداخت شده", "در حال آماده‌سازی", "ارسال شده", "تحویل شده"].map((s) => <option key={s}>{s}</option>)}</select></label><Button className="w-full" onClick={() => setSelected(null)}>ذخیره وضعیت</Button></div>}</DialogContent></Dialog></>;
}
