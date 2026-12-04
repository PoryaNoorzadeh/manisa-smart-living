import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
export function AdminHeading({ title, text, action, onAction }: { title: string; text: string; action?: string; onAction?: () => void }) {
  return <div className="mb-8 flex flex-wrap items-center justify-between gap-4"><div><h1 className="text-3xl font-black">{title}</h1><p className="mt-2 text-sm text-muted-foreground">{text}</p></div>{action && <Button onClick={onAction} className="rounded-xl" size="lg"><Plus />{action}</Button>}</div>;
}
export function adminHead(title: string) {
  return { meta: [{ title: `${title} | مدیریت مانیسا` }, { name: "description", content: `نمایش ${title} در پنل مدیریت مانیسا` }, { property: "og:title", content: `${title} | مانیسا` }, { property: "og:description", content: "پنل مدیریت مانیسا" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] };
}
