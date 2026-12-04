import { Button } from "@/components/ui/button";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Smartphone } from "lucide-react";
import { Logo } from "@/components/site/Logo";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useStore } from "@/lib/store";
import { images } from "@/lib/data";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "ورود | مانیسا" }, { name: "description", content: "ورود با شماره موبایل" }, { property: "og:title", content: "ورود به مانیسا" }, { property: "og:description", content: "ورود با کد یکبار مصرف" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Login,
});

function Login() {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const { login } = useStore();
  const nav = useNavigate();
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <Logo />
          {step === "phone" ? (
            <form className="mt-12" onSubmit={(e) => { e.preventDefault(); if (/^09\d{9}$/.test(phone)) setStep("otp"); }}>
              <h1 className="text-3xl font-black">ورود / ثبت‌نام</h1>
              <p className="mt-2 text-muted-foreground">شماره موبایل خود را وارد کنید تا کد تأیید برایتان ارسال شود.</p>
              <label className="mt-8 flex h-14 items-center gap-3 rounded-2xl border border-border bg-card px-4 focus-within:border-accent">
                <Smartphone className="size-5 text-muted-foreground" />
                <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 11))} dir="ltr" inputMode="numeric" placeholder="09123456789" aria-label="شماره موبایل" className="w-full bg-transparent text-lg tracking-widest outline-hidden" />
              </label>
              <Button variant="presentation" disabled={!/^09\d{9}$/.test(phone)} className="mt-6 h-14 w-full rounded-2xl bg-primary font-bold text-primary-foreground transition hover:bg-accent disabled:opacity-40">دریافت کد تأیید</Button>
            </form>
          ) : (
            <form className="mt-12" onSubmit={(e) => { e.preventDefault(); login(phone); nav({ to: "/admin" }); }}>
              <Button variant="presentation" type="button" onClick={() => setStep("phone")} className="flex items-center gap-1 text-sm font-bold text-accent"><ArrowRight className="size-4" />ویرایش شماره</Button>
              <h1 className="mt-4 text-3xl font-black">کد تأیید</h1>
              <p className="mt-2 text-muted-foreground">کد ۵ رقمی ارسال‌شده به <span dir="ltr" className="font-bold text-foreground">{phone}</span> را وارد کنید.</p>
              <div className="mt-8 flex justify-center" dir="ltr">
                <InputOTP maxLength={5} value={code} onChange={setCode}>
                  <InputOTPGroup className="gap-2">{[0, 1, 2, 3, 4].map((i) => <InputOTPSlot key={i} index={i} className="size-14 rounded-2xl border text-xl" />)}</InputOTPGroup>
                </InputOTP>
              </div>
              <Button variant="presentation" disabled={code.length < 5} className="mt-8 h-14 w-full rounded-2xl bg-primary font-bold text-primary-foreground hover:bg-accent disabled:opacity-40">ورود</Button>
              <p className="mt-4 text-center text-sm text-muted-foreground">نسخه نمایشی: هر کد ۵ رقمی پذیرفته می‌شود.</p>
            </form>
          )}
        </div>
      </div>
      <div className="relative hidden overflow-hidden bg-night lg:block">
        <img src={images.hero} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
        <div className="absolute bottom-16 right-16 left-16 text-primary-foreground"><h2 className="text-4xl font-black leading-tight">کنترل خانه،<br /><span className="text-brand">در دستان شما.</span></h2></div>
      </div>
    </div>
  );
}
