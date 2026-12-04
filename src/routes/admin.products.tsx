import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Pencil, Trash2, Search } from "lucide-react";
import { toast } from "sonner";
import { AdminHeading, adminHead } from "@/components/admin/Shared";
import { products, toman, fa, type Product } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogTitle, DialogHeader } from "@/components/ui/dialog";

export const Route = createFileRoute("/admin/products")({ head: () => adminHead("مدیریت محصولات"), component: AdminProducts });
function AdminProducts() {
  const [list, setList] = useState(products);
  const [query, setQuery] = useState("");
  const [edit, setEdit] = useState<Product | null>(null);
  const [open, setOpen] = useState(false);
  return <>
    <AdminHeading title="محصولات" text="قیمت، موجودی و اطلاعات محصولات" action="محصول جدید" onAction={() => { setEdit(null); setOpen(true); }} />
    <div className="relative mb-6 max-w-md"><Search className="absolute top-3 right-3 size-4 text-muted-foreground" /><Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="جستجوی محصول…" className="bg-card pr-10" /></div>
    <div className="overflow-x-auto"><table className="w-full min-w-[630px] text-right text-sm"><thead className="bg-muted text-muted-foreground"><tr>{["محصول", "دسته‌بندی", "قیمت", "موجودی", "عملیات"].map((x) => <th key={x} className="p-4 font-medium">{x}</th>)}</tr></thead><tbody>{list.filter((p) => p.name.includes(query)).map((p) => <tr key={p.slug} className="border-b border-border"><td className="flex items-center gap-3 p-4"><img src={p.image} alt="" className="size-12 rounded-xl" /><span className="font-bold">{p.name}</span></td><td className="p-4 text-muted-foreground">{p.category}</td><td className="p-4 font-bold">{toman(p.price)}</td><td className="p-4">{fa(p.stock)} عدد</td><td className="p-4"><div className="flex gap-1"><Button variant="ghost" size="icon" aria-label={`ویرایش ${p.name}`} onClick={() => { setEdit(p); setOpen(true); }}><Pencil className="text-accent" /></Button><Button variant="ghost" size="icon" aria-label={`حذف ${p.name}`} onClick={() => { setList(list.filter((x) => x.slug !== p.slug)); toast.success("محصول از فهرست نمایشی حذف شد"); }}><Trash2 className="text-destructive" /></Button></div></td></tr>)}</tbody></table></div>
    <Dialog open={open} onOpenChange={setOpen}><DialogContent className="sm:max-w-lg"><DialogHeader><DialogTitle>{edit ? "ویرایش محصول" : "محصول جدید"}</DialogTitle></DialogHeader><form key={edit?.slug ?? "new"} onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); const name = String(f.get("name") ?? ""); const p: Product = { ...(edit ?? products[0] ?? { image: "", description: "", short: "", features: [], category: "کلید و پریز", price: 0, stock: 0, slug: "" , name: "" }), slug: edit?.slug ?? `demo-${list.length + 1}`, name, price: Number(f.get("price")), stock: Number(f.get("stock")) }; setList(edit ? list.map((x) => x.slug === edit.slug ? p : x) : [...list, p]); setOpen(false); toast.success("تغییرات نمایشی ذخیره شد"); }} className="space-y-5"><div className="space-y-2"><Label>نام محصول</Label><Input name="name" required defaultValue={edit?.name} /></div><div className="grid grid-cols-2 gap-4"><div className="space-y-2"><Label>قیمت (تومان)</Label><Input name="price" type="number" min="0" required defaultValue={edit?.price} /></div><div className="space-y-2"><Label>موجودی</Label><Input name="stock" type="number" min="0" required defaultValue={edit?.stock ?? 0} /></div></div><Button className="w-full">ذخیره تغییرات</Button></form></DialogContent></Dialog>
  </>;
}
