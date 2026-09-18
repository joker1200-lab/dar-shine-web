import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Eye, EyeOff, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [
    { title: "Admin Login | Mkwawaa CRM" },
    { name: "description", content: "Secure administrator access to the Mkwawaa customer relationship dashboard." },
    { property: "og:title", content: "Admin Login | Mkwawaa CRM" },
    { property: "og:description", content: "Secure administrator access to the Mkwawaa CRM." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ]}),
  component: AdminLogin,
});

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    void supabase.auth.getUser().then(({ data }) => {
      if (data.user) void navigate({ to: "/admin", replace: true });
    });
  }, [navigate]);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (signInError) {
      setError("Those login details were not accepted. Please try again.");
      return;
    }
    await navigate({ to: "/admin", replace: true });
  }

  async function signInWithGoogle() {
    setLoading(true);
    setError("");
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    if (result.error) {
      setLoading(false);
      setError("Google sign-in could not be completed. Please try again.");
      return;
    }
    if (!result.redirected) await navigate({ to: "/admin", replace: true });
  }

  return <main className="grid min-h-screen bg-surface lg:grid-cols-[.9fr_1.1fr]">
    <section className="hidden bg-navy p-12 text-primary-foreground lg:flex lg:flex-col lg:justify-between">
      <a href="/" className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-md bg-lime text-xl font-black text-navy">M</span><span><b className="block text-xl">MKWAWAA</b><small className="font-semibold uppercase text-lime">Cleaning & fumigation</small></span></a>
      <div className="max-w-xl"><p className="text-sm font-bold uppercase text-lime">Private workspace</p><h1 className="mt-4 text-6xl font-bold leading-tight">Every customer enquiry, clearly organised.</h1><p className="mt-6 text-lg text-primary-foreground/65">Securely follow leads from first contact through booking and completion.</p></div>
      <p className="text-sm text-primary-foreground/50">Mkwawaa • Dar es Salaam</p>
    </section>
    <section className="flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">
        <a href="/" className="mb-12 inline-flex items-center gap-2 text-sm font-bold text-primary"><ArrowLeft className="size-4" /> Back to website</a>
        <span className="grid size-12 place-items-center rounded-md bg-lime text-navy"><LockKeyhole /></span>
        <h1 className="mt-6 text-4xl font-bold text-navy">Admin login</h1>
        <p className="mt-3 text-muted-foreground">Sign in to manage bookings and customer follow-ups.</p>
        <form onSubmit={signIn} className="mt-8 grid gap-5">
          <label className="grid gap-2 text-sm font-bold">Email address<input value={email} onChange={(e) => setEmail(e.target.value)} required type="email" autoComplete="email" className="h-12 rounded-md border bg-background px-4 font-normal outline-none focus:ring-2 focus:ring-ring" /></label>
          <label className="grid gap-2 text-sm font-bold">Password<span className="relative"><input value={password} onChange={(e) => setPassword(e.target.value)} required type={showPassword ? "text" : "password"} autoComplete="current-password" className="h-12 w-full rounded-md border bg-background px-4 pr-12 font-normal outline-none focus:ring-2 focus:ring-ring" /><Button type="button" size="icon" variant="ghost" onClick={() => setShowPassword((value) => !value)} className="absolute right-1 top-1.5" aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff /> : <Eye />}</Button></span></label>
          {error && <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
          <Button disabled={loading} type="submit" className="h-12 bg-navy text-primary-foreground hover:bg-primary">{loading ? "Signing in…" : "Sign in securely"}</Button>
        </form>
        <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />OR<span className="h-px flex-1 bg-border" /></div>
        <Button disabled={loading} type="button" variant="outline" onClick={signInWithGoogle} className="h-12 w-full">Continue with Google</Button>
        <p className="mt-8 text-center text-xs leading-5 text-muted-foreground">Access is limited to approved Mkwawaa administrators.</p>
      </div>
    </section>
  </main>;
}