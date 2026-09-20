import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { CalendarClock, CheckCircle2, LayoutDashboard, LogOut, Phone, RefreshCw, Search, ShieldAlert, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import type { Tables, Enums } from "@/integrations/supabase/types";
import vanVintoLogo from "@/assets/van-vinto-logo.jpg.asset.json";

type Lead = Tables<"crm_leads">;
type LeadStatus = Enums<"lead_status">;
const statuses: LeadStatus[] = ["new", "contacted", "quoted", "booked", "completed", "lost"];

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [
    { title: "CRM Dashboard | Van Vinto" },
    { name: "description", content: "Private Van Vinto customer enquiries and booking management dashboard." },
    { property: "og:title", content: "Van Vinto CRM Dashboard" },
    { property: "og:description", content: "Private customer relationship management workspace." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ]}),
  component: AdminDashboard,
});

function AdminDashboard() {
  const navigate = useNavigate();
  const { user } = Route.useRouteContext();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState<boolean | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<LeadStatus | "all">("all");

  async function loadLeads() {
    setLoading(true);
    const { data: role } = await supabase.from("user_roles").select("role").eq("user_id", user.id).eq("role", "admin").maybeSingle();
    if (!role) { setAuthorized(false); setLoading(false); return; }
    setAuthorized(true);
    const { data } = await supabase.from("crm_leads").select("*").order("created_at", { ascending: false });
    setLeads(data ?? []);
    setLoading(false);
  }

  useEffect(() => { void loadLeads(); }, []);

  const filtered = useMemo(() => leads.filter((lead) => {
    const matchesFilter = filter === "all" || lead.status === filter;
    const needle = query.toLowerCase();
    return matchesFilter && (!needle || `${lead.full_name} ${lead.phone} ${lead.area} ${lead.service}`.toLowerCase().includes(needle));
  }), [filter, leads, query]);

  async function updateStatus(id: string, status: LeadStatus) {
    const { error } = await supabase.from("crm_leads").update({ status }).eq("id", id);
    if (!error) setLeads((items) => items.map((item) => item.id === id ? { ...item, status } : item));
  }

  async function signOut() {
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  }

  if (authorized === false) return <main className="grid min-h-screen place-items-center bg-surface px-5"><div className="max-w-md text-center"><span className="mx-auto grid size-16 place-items-center rounded-full bg-lime text-navy"><ShieldAlert className="size-8" /></span><h1 className="mt-6 text-4xl font-bold text-navy">Admin approval required</h1><p className="mt-4 text-muted-foreground">You are signed in, but this account has not yet been approved for CRM access.</p><Button onClick={signOut} className="mt-7">Sign out</Button></div></main>;

  const newCount = leads.filter((lead) => lead.status === "new").length;
  const bookedCount = leads.filter((lead) => lead.status === "booked").length;
  const completedCount = leads.filter((lead) => lead.status === "completed").length;

  return <div className="min-h-screen bg-surface text-foreground">
    <header className="border-b bg-background"><div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8"><a href="/" className="flex items-center gap-3"><img src={vanVintoLogo.url} alt="Van Vinto Enterprises LTD" className="h-12 w-16 object-contain" /><span><b className="block text-navy">VAN VINTO CRM</b><small className="text-xs text-muted-foreground">Customer workspace</small></span></a><div className="flex items-center gap-2"><span className="hidden text-sm text-muted-foreground sm:block">{user.email}</span><Button size="icon" variant="outline" onClick={signOut} aria-label="Sign out"><LogOut /></Button></div></div></header>
    <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-xs font-bold uppercase text-primary">Customer relationships</p><h1 className="mt-2 text-4xl font-bold text-navy">Enquiry dashboard</h1><p className="mt-2 text-muted-foreground">Track every website booking from first contact to completed service.</p></div><Button variant="outline" onClick={loadLeads}><RefreshCw className={loading ? "animate-spin" : ""} /> Refresh</Button></div>
      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[
        { label: "Total leads", value: leads.length, Icon: Users },
        { label: "New", value: newCount, Icon: LayoutDashboard },
        { label: "Booked", value: bookedCount, Icon: CalendarClock },
        { label: "Completed", value: completedCount, Icon: CheckCircle2 },
      ].map(({ label, value, Icon }) => <article key={label} className="rounded-lg border bg-card p-5 shadow-sm"><Icon className="size-5 text-primary" /><p className="mt-5 text-3xl font-bold text-navy">{value}</p><p className="mt-1 text-sm text-muted-foreground">{label}</p></article>)}</section>
      <section className="mt-8"><div className="flex flex-col gap-3 rounded-lg border bg-card p-4 sm:flex-row"><label className="relative flex-1"><Search className="absolute left-3 top-3 size-4 text-muted-foreground" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, phone, area, or service" className="h-10 w-full rounded-md border bg-background pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring" /></label><select value={filter} onChange={(event) => setFilter(event.target.value as LeadStatus | "all")} className="h-10 rounded-md border bg-background px-3 text-sm"><option value="all">All stages</option>{statuses.map((status) => <option value={status} key={status}>{status[0]?.toUpperCase()}{status.slice(1)}</option>)}</select></div>
        <div className="mt-4 grid gap-4">{loading ? <div className="rounded-lg border bg-card p-12 text-center text-muted-foreground">Loading enquiries…</div> : filtered.length === 0 ? <div className="rounded-lg border bg-card p-12 text-center"><Users className="mx-auto size-8 text-muted-foreground" /><p className="mt-3 font-bold text-navy">No enquiries found</p><p className="mt-1 text-sm text-muted-foreground">New website bookings will appear here automatically.</p></div> : filtered.map((lead) => <article key={lead.id} className="rounded-lg border bg-card p-5 shadow-sm"><div className="flex flex-col gap-5 lg:flex-row lg:items-center"><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h2 className="text-xl font-bold text-navy">{lead.full_name}</h2><span className="rounded-full bg-lime/25 px-2.5 py-1 text-xs font-bold text-primary">{lead.status}</span><span className="text-xs text-muted-foreground">{new Date(lead.created_at).toLocaleDateString()}</span></div><div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground"><a href={`tel:${lead.phone}`} className="flex items-center gap-1.5 font-semibold text-primary"><Phone className="size-4" />{lead.phone}</a><span>{lead.area}</span><span>{lead.service}</span></div>{lead.message && <p className="mt-3 text-sm leading-6">{lead.message}</p>}</div><label className="grid min-w-44 gap-1.5 text-xs font-bold uppercase text-muted-foreground">Move to<select value={lead.status} onChange={(event) => void updateStatus(lead.id, event.target.value as LeadStatus)} className="h-10 rounded-md border bg-background px-3 text-sm font-normal text-foreground">{statuses.map((status) => <option value={status} key={status}>{status[0]?.toUpperCase()}{status.slice(1)}</option>)}</select></label></div></article>)}</div>
      </section>
    </main>
  </div>;
}