import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { LayoutDashboard, Package, ShoppingBag, Newspaper, Users, Download, Mail, LogOut, ArrowUpLeft, Menu, X, Bell, Search } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/site/Logo";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin")({ component: AdminShell });
const items = [
  { to: "/admin", name: "نمای کلی", icon: LayoutDashboard },
  { to: "/admin/products", name: "محصولات", icon: Package },
  { to: "/admin/orders", name: "سفارش‌ها", icon: ShoppingBag },
  { to: "/admin/posts", name: "محتوا و اخبار", icon: Newspaper },
  { to: "/admin/releases", name: "نسخه‌ها و آپدیت", icon: Download },
  { to: "/admin/users", name: "مدیران", icon: Users },
  { to: "/admin/messages", name: "پیام‌ها", icon: Mail },
] as const;
function AdminShell() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background lg:pr-64">
      <aside className={`fixed inset-y-0 right-0 z-50 w-64 bg-sidebar p-5 text-sidebar-foreground transition-transform ${open ? "translate-x-0" : "translate-x-full lg:translate-x-0"}`}>
        <div className="flex items-center justify-between pt-3"><Link to="/"><Logo light /></Link><Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="بستن منوی مدیریت" className="lg:hidden"><X /></Button></div>
        <div className="mt-6 flex items-center gap-3 border-y border-sidebar-border py-5">
          <div className="grid size-10 place-items-center rounded-xl bg-sidebar-primary font-black text-sidebar-primary-foreground">پ</div>
          <div><div className="font-bold">پوریا نورزاده</div><div className="mt-1 text-xs text-sidebar-primary">سوپرادمین</div></div>
        </div>
        <nav className="mt-6 space-y-2">{items.map((n) => <Link key={n.to} to={n.to} activeOptions={{ exact: true }} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-sidebar-foreground/70 transition hover:bg-sidebar-accent" activeProps={{ className: "bg-sidebar-accent text-sidebar-primary" }}><n.icon className="size-5" />{n.name}</Link>)}</nav>
        <div className="absolute right-5 bottom-6 left-5 space-y-2 border-t border-sidebar-border pt-5">
          <Link to="/" className="flex items-center justify-between rounded-xl p-3 text-sm">مشاهده سایت<ArrowUpLeft className="size-4" /></Link>
          <Link to="/login" className="flex items-center gap-3 rounded-xl p-3 text-sm text-sidebar-foreground/60"><LogOut className="size-4" />خروج</Link>
        </div>
      </aside>
      {open && <div className="fixed inset-0 z-40 bg-primary/60 lg:hidden" onClick={() => setOpen(false)} />}
      <header className="flex h-20 items-center justify-between gap-4 border-b border-border bg-card px-5 md:px-10">
        <div className="flex min-w-0 items-center gap-3"><Button variant="ghost" size="icon" onClick={() => setOpen(true)} aria-label="منوی مدیریت" className="lg:hidden"><Menu /></Button><span className="truncate font-bold">مدیریت مانیسا</span><span className="hidden rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground sm:block">نسخه نمایشی</span></div>
        <div className="flex shrink-0 items-center gap-3"><Search className="size-5 text-muted-foreground" /><Bell className="size-5 text-muted-foreground" /><div className="grid size-9 place-items-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">پ</div></div>
      </header>
      <main className="mx-auto max-w-7xl p-5 md:p-10"><Outlet /></main>
    </div>
  );
}
