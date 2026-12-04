import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AdminHeading, adminHead } from "@/components/admin/Shared";
import { posts, type Post, images } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
export const Route = createFileRoute("/admin/posts")({ head: () => adminHead("محتوا و اخبار"), component: Posts });
function Posts() {
  const [list, setList] = useState(posts); const [open, setOpen] = useState(false); const [edit, setEdit] = useState<Post | null>(null);
  return <><AdminHeading title="محتوا و اخبار" text="مقالات، راهنماها و خبرهای مانیسا" action="مطلب جدید" onAction={() => { setEdit(null); setOpen(true); }} /><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{list.map((p) => <div key={p.slug} className="overflow-hidden rounded-2xl bg-card"><img src={p.image} alt="" className="aspect-[16/9] w-full object-cover" /><div className="p-5"><span className="text-xs text-accent">{p.category} · {p.date}</span><h2 className="mt-2 font-bold">{p.title}</h2><div className="mt-5 flex justify-between"><span className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">منتشر شده</span><div><Button variant="ghost" size="icon" aria-label={`ویرایش ${p.title}`} onClick={() => { setEdit(p); setOpen(true); }}><Pencil /></Button><Button variant="ghost" size="icon" aria-label={`حذف ${p.title}`} onClick={() => setList(list.filter((x) => x.slug !== p.slug))}><Trash2 className="text-destructive" /></Button></div></div></div></div>)}</div><Dialog open={open} onOpenChange={setOpen}><DialogContent className="sm:max-w-2xl"><DialogHeader><DialogTitle>{edit ? "ویرایش مطلب" : "مطلب جدید"}</DialogTitle></DialogHeader><form key={edit?.slug ?? "new"} className="space-y-4" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); const p: Post = { slug: edit?.slug ?? `post-${list.length}`, title: String(f.get("title") ?? ""), excerpt: "", content: String(f.get("content") ?? ""), date: "۱۲ آذر ۱۴۰۵", category: "اخبار", image: edit?.image ?? images.hero, read: "۳ دقیقه" }; setList(edit ? list.map((x) => x.slug === edit.slug ? p : x) : [...list, p]); setOpen(false); toast.success("مطلب نمایشی ذخیره شد"); }}><Input name="title" defaultValue={edit?.title} required placeholder="عنوان مطلب" aria-label="عنوان مطلب" /><Textarea name="content" defaultValue={edit?.content} rows={8} placeholder="متن مطلب…" aria-label="متن مطلب" /><Button className="w-full">انتشار مطلب</Button></form></DialogContent></Dialog></>;
}
