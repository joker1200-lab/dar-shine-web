import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowRight, Building2, Bug, Check, ChevronRight,
  Droplets, Facebook, Instagram, Menu, MessageCircle, Phone,
  ShieldCheck, Sparkle, Star, Quote, UserRound, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Conversation, ConversationContent } from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import { PromptInput, PromptInputFooter, PromptInputSubmit, PromptInputTextarea } from "@/components/ai-elements/prompt-input";
import { supabase } from "@/integrations/supabase/client";
import vanVintoLogo from "@/assets/van-vinto-logo.jpg.asset.json";
import bot from "@/assets/mkwawaa-bot.png";
import officeAsset from "@/assets/Office-Park-Cleaning-Services002.jpg.asset.json";
import hallAsset from "@/assets/images_4.jpeg.asset.json";
import poolAsset from "@/assets/images_5.jpeg.asset.json";
import officeSmallAsset from "@/assets/images_3.jpeg.asset.json";
import homeAsset from "@/assets/image-1-1.jpg.asset.json";
import fumigationAsset from "@/assets/fumigation.jpg.asset.json";
import warehouseAsset from "@/assets/fumigation-1.png.asset.json";
import warehouseWideAsset from "@/assets/fumigation-2.jpg.asset.json";
import outdoorAsset from "@/assets/fumigation-services-in-Runda-Nairobi-300x300.jpeg.asset.json";
import controlAsset from "@/assets/fumigation-control-service-500x500.jpg.asset.json";
import neemaPortrait from "@/assets/testimonial-neema.jpg";
import jumaPortrait from "@/assets/testimonial-juma.jpg";
import rehemaPortrait from "@/assets/testimonial-rehema.jpg";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Van Vinto Enterprises LTD | Fumigation Dar es Salaam" },
    { name: "description", content: "Reliable office, home, pool and fumigation services across Dar es Salaam. Book a free assessment today." },
    { property: "og:title", content: "Van Vinto Enterprises LTD" },
    { property: "og:description", content: "Dar es Salaam's detail-driven cleaning and pest control team." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ]}), component: HomePage,
});

const slides = [
  { src: fumigationAsset.url, kicker: "Professional fumigation", title: "Pests out. Peace of mind in.", copy: "Targeted fumigation for homes, offices, warehouses and compounds across Dar es Salaam." },
  { src: warehouseWideAsset.url, kicker: "Commercial pest control", title: "Protect the spaces your business depends on.", copy: "Careful treatment plans for termites, cockroaches, rodents and other persistent pests." },
  { src: officeAsset.url, kicker: "Professional cleaning", title: "Clean spaces, professionally maintained.", copy: "Reliable cleaning teams for offices, homes, pools and high-traffic facilities." },
] as const;

const services = [
  { icon: Bug, title: "Fumigation & Pest Control", copy: "Our specialist service for cockroaches, termites, rodents and other pests.", img: controlAsset.url, featured: true },
  { icon: Building2, title: "Office Cleaning", copy: "Daily and scheduled cleaning for productive, healthy workplaces.", img: officeSmallAsset.url, featured: false },
  { icon: Droplets, title: "Home & Deep Cleaning", copy: "Thorough care for every room, surface, and hard-to-reach corner.", img: homeAsset.url, featured: false },
  { icon: Sparkle, title: "Pool Cleaning", copy: "Water testing, debris removal, scrubbing, and routine maintenance.", img: poolAsset.url, featured: false },
];

const proof = ["Fumigation-first property care", "Dar es Salaam-wide service", "Private booking details", "Assessment before a final quote"];
const gallery = [
  { src: fumigationAsset.url, label: "Targeted pest treatment", category: "Fumigation" },
  { src: warehouseAsset.url, label: "Indoor fumigation equipment", category: "Fumigation" },
  { src: warehouseWideAsset.url, label: "Commercial space treatment", category: "Fumigation" },
  { src: outdoorAsset.url, label: "Outdoor compound pest control", category: "Fumigation" },
  { src: controlAsset.url, label: "Specialist pest control", category: "Fumigation" },
  { src: officeAsset.url, label: "Office and facility cleaning", category: "Property care" },
  { src: hallAsset.url, label: "Cleaning carts and floor care", category: "Property care" },
  { src: officeSmallAsset.url, label: "Workplace cleaning", category: "Property care" },
  { src: homeAsset.url, label: "Detailed floor cleaning", category: "Property care" },
  { src: poolAsset.url, label: "Pool maintenance supplies", category: "Property care" },
];
const trustDetails = [
  { icon: Bug, title: "Fumigation comes first", copy: "Explore treatment options for cockroaches, termites and rodents, with an estimate tailored to your property." },
  { icon: ShieldCheck, title: "Your privacy matters", copy: "Booking details stay private, and our portfolio does not identify client companies." },
  { icon: Building2, title: "Local property care", copy: "Request an assessment for your home, workplace or compound in Dar es Salaam." },
  { icon: Check, title: "Know what to expect", copy: "Read our preparation and safety answers, then request a callback before deciding on a service." },
];
const portfolio = [
  { src: warehouseWideAsset.url, label: "Warehouse fumigation", area: "1,800 m²" },
  { src: officeAsset.url, label: "Corporate facility care", area: "24 work zones" },
  { src: outdoorAsset.url, label: "Outdoor pest control", area: "Residential compound" },
  { src: hallAsset.url, label: "High-traffic floor care", area: "After-hours service" },
];

const articles = [
  { tag: "Pest control", title: "5 early signs termites may be in your property", date: "7 min read", img: warehouseAsset.url },
  { tag: "Workplace", title: "How often should a busy office be deep cleaned?", date: "5 min read", img: officeAsset.url },
  { tag: "Home care", title: "A practical rainy-season cleaning checklist", date: "4 min read", img: homeAsset.url },
  { tag: "Pool care", title: "Why clear pool water can still need treatment", date: "6 min read", img: poolAsset.url },
];

const testimonials = [
  { name: "Neema A.", area: "Masaki", service: "Home deep cleaning", quote: "The team arrived on time and treated every room with care. Our home felt fresh, calm, and truly finished.", image: neemaPortrait },
  { name: "Juma K.", area: "Mikocheni", service: "Office cleaning", quote: "They worked around our office hours without disruption. The difference in our workspace was visible the next morning.", image: jumaPortrait },
  { name: "Rehema M.", area: "Mbezi Beach", service: "Fumigation", quote: "Everything was explained clearly, including the safety steps. The follow-up gave our family real peace of mind.", image: rehemaPortrait },
];

function ProofStrip({ items = proof }: { items?: string[] }) {
  return <div className="overflow-hidden border-y border-navy/10 bg-lime py-3 text-navy"><div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap font-semibold"><span className="flex gap-10">{[...items, ...items].map((item, i) => <span key={i} className="flex items-center gap-2"><Check className="size-4" />{item}</span>)}</span><span className="flex gap-10">{[...items, ...items].map((item, i) => <span key={i} className="flex items-center gap-2"><Check className="size-4" />{item}</span>)}</span></div></div>;
}

function SectionHead({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return <div className="mb-10 max-w-2xl animate-reveal"><p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-primary">{eyebrow}</p><h2 className="text-3xl font-black leading-[1.05] text-navy sm:text-5xl">{title}</h2>{copy && <p className="mt-4 text-muted-foreground sm:text-lg">{copy}</p>}</div>;
}

function HomePage() {
  const [slide, setSlide] = useState(0);
  const [menu, setMenu] = useState(false);
  const [booked, setBooked] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState(["Karibu! I’m Safi. How can I help with your cleaning or fumigation today?"]);
  const [property, setProperty] = useState("home");
  const [size, setSize] = useState(100);
  const [pest, setPest] = useState("cockroaches");
  const currentSlide = slides[slide] ?? slides[0];

  useEffect(() => { const id = window.setInterval(() => setSlide((s) => (s + 1) % slides.length), 6000); return () => window.clearInterval(id); }, []);
  const estimate = useMemo(() => {
    const base = property === "warehouse" ? 180000 : property === "office" ? 120000 : 80000;
    const multiplier = pest === "termites" ? 1.6 : pest === "rodents" ? 1.25 : 1;
    return Math.round((base + size * 620) * multiplier / 5000) * 5000;
  }, [property, size, pest]);

  async function submitBooking(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBookingLoading(true);
    setBookingError("");
    const form = new FormData(e.currentTarget);
    const { error } = await supabase.from("crm_leads").insert({
      full_name: String(form.get("full_name") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim(),
      area: String(form.get("area") ?? "").trim(),
      service: String(form.get("service") ?? "").trim(),
      source: "website",
      status: "new",
    });
    setBookingLoading(false);
    if (error) {
      setBookingError("We could not send your request. Please try again or call us directly.");
      return;
    }
    setBooked(true);
  }
  function sendChat(message: { text: string }) { const text = message.text.trim(); if (!text) return; setMessages((m) => [...m, text, "Thanks! Tell me your area in Dar es Salaam and the type of property. Our team will guide you to the right service."]); }

  return <div className="min-h-screen bg-background text-foreground">
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#top" aria-label="Van Vinto Enterprises LTD home"><img src={vanVintoLogo.url} alt="Van Vinto Enterprises LTD" className="h-14 w-auto max-w-36 object-contain sm:max-w-44" /></a>
        <nav className="hidden items-center gap-7 text-sm font-semibold lg:flex">{["Services","Portfolio","Gallery","Calculator","Insights","FAQ"].map(x => <a className="transition hover:text-primary" href={`#${x.toLowerCase()}`} key={x}>{x}</a>)}</nav>
        <div className="hidden items-center gap-3 sm:flex"><Link to="/auth"><Button size="icon" variant="ghost" aria-label="Admin login" title="Admin login"><UserRound /></Button></Link><a href="tel:+255000000000" aria-label="Call Van Vinto"><Button size="icon" variant="outline"><Phone /></Button></a><a href="#booking"><Button className="bg-lime text-navy shadow-none hover:bg-lime/80">Book a visit <ArrowRight /></Button></a></div>
        <Button className="lg:hidden" size="icon" variant="ghost" onClick={() => setMenu(!menu)} aria-label="Toggle navigation">{menu ? <X /> : <Menu />}</Button>
      </div>
      {menu && <nav className="grid gap-1 border-t bg-background p-4 lg:hidden">{["Services","Portfolio","Gallery","Calculator","Insights","FAQ"].map(x => <a onClick={() => setMenu(false)} className="rounded-md px-3 py-3 font-semibold hover:bg-muted" href={`#${x.toLowerCase()}`} key={x}>{x}</a>)}<Link onClick={() => setMenu(false)} to="/auth" className="flex items-center gap-2 rounded-md px-3 py-3 font-semibold hover:bg-muted"><UserRound className="size-4" /> Admin login</Link></nav>}
    </header>

    <main id="top">
      <section className="relative min-h-[810px] overflow-hidden bg-navy pt-18 text-primary-foreground sm:min-h-[760px]">
        {slides.map((item, i) => <img key={item.src} src={item.src} alt={item.title} className={`absolute inset-0 h-full w-full object-cover transition duration-1000 ${i === slide ? "scale-100 opacity-55" : "scale-105 opacity-0"}`} />)}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--navy)_0%,color-mix(in_oklab,var(--navy)_82%,transparent)_48%,transparent_100%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:py-20 lg:grid-cols-[1.1fr_.72fr] lg:px-8">
          <div className="flex min-h-[460px] flex-col justify-center animate-reveal">
            <p className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[.16em] text-lime"><span className="h-px w-8 bg-lime" />{currentSlide.kicker}</p>
            <h1 className="max-w-3xl text-5xl font-black leading-[.95] sm:text-7xl lg:text-8xl">{currentSlide.title}</h1>
            <p className="mt-6 max-w-xl text-lg text-primary-foreground/75 sm:text-xl">{currentSlide.copy}</p>
            <div className="mt-8 flex items-center gap-4"><a href="#services"><Button size="lg" className="h-12 bg-lime text-navy shadow-none hover:bg-lime/80">Explore services <ArrowRight /></Button></a><Button onClick={() => setSlide((slide+1)%slides.length)} size="icon" variant="outline" className="size-12 border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10" aria-label="Next image"><ChevronRight /></Button><span className="font-mono text-sm">0{slide+1} / 03</span></div>
          </div>
          <form id="booking" onSubmit={submitBooking} className="self-center rounded-lg bg-background p-5 text-foreground shadow-2xl sm:p-7">
            {booked ? <div className="grid min-h-96 place-items-center text-center"><div><span className="mx-auto grid size-16 place-items-center rounded-full bg-lime text-navy"><Check className="size-8" /></span><h3 className="mt-5 text-2xl font-bold">Request received.</h3><p className="mt-2 text-muted-foreground">We’ll call you shortly to confirm your assessment.</p><Button type="button" className="mt-6" variant="outline" onClick={() => setBooked(false)}>Make another booking</Button></div></div> : <><p className="text-xs font-bold uppercase tracking-[.16em] text-primary">Free assessment</p><h2 className="mt-2 text-2xl font-black text-navy">Tell us what needs attention.</h2><div className="mt-6 grid gap-4"><input required name="full_name" aria-label="Full name" placeholder="Your full name" className="h-12 rounded-md border bg-background px-4 outline-none focus:ring-2 focus:ring-ring" /><input required name="phone" type="tel" aria-label="Phone number" placeholder="Phone number" className="h-12 rounded-md border bg-background px-4 outline-none focus:ring-2 focus:ring-ring" /><select required name="service" aria-label="Service" defaultValue="" className="h-12 rounded-md border bg-background px-4 outline-none focus:ring-2 focus:ring-ring"><option value="" disabled>Choose a service</option><option>Office cleaning</option><option>Home & deep cleaning</option><option>Fumigation</option><option>Pool cleaning</option></select><input required name="area" aria-label="Location" placeholder="Area in Dar es Salaam" className="h-12 rounded-md border bg-background px-4 outline-none focus:ring-2 focus:ring-ring" />{bookingError && <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">{bookingError}</p>}<Button disabled={bookingLoading} type="submit" className="h-12 bg-navy text-primary-foreground hover:bg-primary">{bookingLoading ? "Sending request…" : "Request a callback"} <ArrowRight /></Button></div><p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground"><ShieldCheck className="size-4 text-primary" /> Your details stay private.</p></>}
          </form>
        </div>
      </section>
      <ProofStrip />

      <section id="services" className="mx-auto max-w-7xl px-5 py-24 lg:px-8"><SectionHead eyebrow="What we do" title="Fumigation first. Complete property care." copy="Expert pest control is our specialty, supported by dependable cleaning services for every space." /><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{services.map((s, i) => <article key={s.title} className={`group overflow-hidden rounded-lg border bg-card transition duration-500 hover:-translate-y-2 hover:shadow-xl ${s.featured ? "ring-2 ring-lime lg:col-span-2" : ""}`}><div className="relative aspect-[4/3] overflow-hidden"><img loading="lazy" src={s.img} alt={s.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" /><span className="absolute left-4 top-4 grid size-11 place-items-center rounded-md bg-lime text-navy"><s.icon /></span></div><div className="p-5"><span className="font-mono text-xs text-muted-foreground">0{i+1}</span><h3 className="mt-3 text-xl font-bold text-navy">{s.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{s.copy}</p><a href="#booking" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary">Get a quote <ArrowRight className="size-4 transition group-hover:translate-x-1" /></a></div></article>)}</div></section>
      <ProofStrip />

      <section aria-labelledby="trust-title" className="mx-auto max-w-7xl px-5 py-16 lg:px-8"><div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-bold uppercase text-primary">Confidence at every step</p><h2 id="trust-title" className="mt-3 text-3xl font-bold text-navy">More than a promise. A clear way to get started.</h2></div><a href="#gallery" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-primary">See service photos <ArrowRight className="size-4" /></a></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{trustDetails.map((item) => <article key={item.title} className="rounded-lg border bg-card p-6"><span className="grid size-12 place-items-center rounded-lg bg-primary/10 text-primary"><item.icon className="size-6" /></span><h3 className="mt-5 text-lg font-bold text-navy">{item.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{item.copy}</p></article>)}</div></section>

      <section id="testimonials" className="overflow-hidden bg-surface py-24"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><SectionHead eyebrow="Illustrative client stories" title="Trusted in homes and workplaces across Dar." copy="Examples of the experiences our services aim to deliver. These sample stories are not verified customer reviews." /><div className="mb-10 flex items-center gap-2 text-sm font-bold text-navy"><span className="flex text-lime">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-current" />)}</span> Property care with peace of mind</div></div><div className="grid gap-5 md:grid-cols-3">{testimonials.map((item, i) => <article key={item.name} className="group overflow-hidden rounded-lg border bg-card shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl"><div className="relative aspect-[5/4] overflow-hidden"><img loading="lazy" width={816} height={816} src={item.image} alt={`${item.name}, representative portrait in ${item.area}`} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /><span className="absolute bottom-4 right-4 grid size-11 place-items-center rounded-full bg-lime text-navy shadow-lg"><Quote className="size-5 fill-current" /></span></div><div className="p-6"><div className="flex text-lime" aria-label="Illustrative five-star experience">{Array.from({ length: 5 }).map((_, star) => <Star key={star} className="size-4 fill-current" />)}</div><blockquote className="mt-4 text-base leading-7 text-foreground">“{item.quote}”</blockquote><div className="mt-5 border-t pt-4"><p className="font-bold text-navy">{item.name}</p><p className="mt-1 text-xs font-semibold uppercase text-muted-foreground">{item.service} • {item.area}</p></div></div><div className="h-1 bg-lime transition-all duration-500 group-hover:h-2" /></article>)}</div><p className="mt-6 text-center text-xs text-muted-foreground">Sample quotes and names with representative portraits; not verified customer testimonials.</p></div></section>
      <ProofStrip items={["Explore our service photos", "Privacy-conscious portfolio", "Homes, offices and compounds", "Local service in Dar es Salaam"]} />

      <section id="portfolio" className="bg-navy py-24 text-primary-foreground"><div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionHead eyebrow="Selected work" title="The results speak. Our clients stay private." copy="A glimpse at recent transformations across commercial and residential spaces." /><div className="grid gap-4 md:grid-cols-2">{portfolio.map((p,i) => <article key={p.label} className={`group relative overflow-hidden rounded-lg ${i===0 ? "md:row-span-2" : ""}`}><img loading="lazy" src={p.src} alt={p.label} className={`w-full object-cover transition duration-700 group-hover:scale-105 ${i===0 ? "h-full min-h-[420px]" : "h-64"}`} /><div className="absolute inset-0 bg-[linear-gradient(0deg,var(--navy),transparent_65%)]"/><div className="absolute bottom-0 p-6"><p className="text-xs font-bold uppercase tracking-[.15em] text-lime">Private client • Dar es Salaam</p><h3 className="mt-2 text-2xl font-bold">{p.label}</h3><p className="mt-1 text-sm text-primary-foreground/70">{p.area}</p></div></article>)}</div></div></section>
      <ProofStrip items={["No client company names displayed", "Commercial and residential care", "Pest treatment and cleaning", "View the full service gallery"]} />

      <section id="calculator" className="py-24"><div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.8fr_1.2fr] lg:px-8"><div><SectionHead eyebrow="Instant estimate" title="Plan your fumigation budget." copy="Adjust the details for a quick guide. Final pricing follows an on-site assessment." /><div className="rounded-lg bg-navy p-7 text-primary-foreground"><p className="text-sm text-primary-foreground/65">Estimated range</p><p className="mt-2 text-4xl font-black text-lime">TZS {estimate.toLocaleString()}</p><p className="mt-2 text-sm text-primary-foreground/65">Typical range ± 15% • inspection confirms price</p><a href="#booking"><Button className="mt-6 w-full bg-lime text-navy hover:bg-lime/80">Book free assessment</Button></a></div></div><div className="rounded-lg border bg-card p-6 sm:p-9"><div className="grid gap-7"><label className="grid gap-2 font-bold">Property type<select value={property} onChange={e=>setProperty(e.target.value)} className="h-12 rounded-md border bg-background px-4 font-normal"><option value="home">Home / apartment</option><option value="office">Office / shop</option><option value="warehouse">Warehouse / facility</option></select></label><label className="grid gap-3 font-bold"><span className="flex justify-between">Approximate size <b className="text-primary">{size} m²</b></span><input type="range" min="20" max="1000" step="10" value={size} onChange={e=>setSize(Number(e.target.value))} className="accent-[var(--primary)]" /></label><label className="grid gap-2 font-bold">Main pest<select value={pest} onChange={e=>setPest(e.target.value)} className="h-12 rounded-md border bg-background px-4 font-normal"><option value="cockroaches">Cockroaches / ants</option><option value="rodents">Rodents</option><option value="termites">Termites</option></select></label><div className="grid grid-cols-3 gap-3">{["Safe methods","Clear quote","Follow-up"].map(x=><div key={x} className="rounded-md bg-muted p-3 text-center text-xs font-bold"><Check className="mx-auto mb-2 size-4 text-primary" />{x}</div>)}</div></div></div></div></section>
      <ProofStrip items={["Transparent budget estimates", "Final quote after assessment", "Property-specific options", "Request a callback before booking"]} />

      <section id="gallery" className="bg-surface py-24"><div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionHead eyebrow="Service gallery" title="See the care behind every service." copy="Explore our supplied service photos, from targeted fumigation to everyday property care. Client company names are never displayed." /><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{gallery.map((photo) => <figure key={photo.src} className="group overflow-hidden rounded-lg border bg-card shadow-sm"><div className="aspect-[4/3] overflow-hidden"><img src={photo.src} alt={photo.label} loading="lazy" width={800} height={600} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div><figcaption className="flex items-center justify-between gap-3 p-5"><div><p className="text-xs font-bold uppercase text-primary">{photo.category}</p><h3 className="mt-1 text-lg font-bold text-navy">{photo.label}</h3></div><ShieldCheck className="size-6 shrink-0 text-primary" /></figcaption></figure>)}</div></div></section>
      <ProofStrip items={["Service photos you can explore", "Client company names kept private", "Fumigation is our specialty", "Cleaning for homes and workplaces"]} />

      <section id="insights" className="mx-auto max-w-7xl px-5 py-24 lg:px-8"><SectionHead eyebrow="Clean notes" title="Practical advice for healthier spaces." /><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{articles.map(a=><article key={a.title} className="group"><div className="aspect-[4/3] overflow-hidden rounded-lg"><img loading="lazy" src={a.img} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div><p className="mt-4 text-xs font-bold uppercase tracking-[.14em] text-primary">{a.tag} • {a.date}</p><h3 className="mt-2 text-xl font-bold leading-tight text-navy">{a.title}</h3><button className="mt-4 flex items-center gap-2 text-sm font-bold text-primary">Read article <ArrowRight className="size-4" /></button></article>)}</div></section>
      <ProofStrip />

      <section id="faq" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[.7fr_1.3fr] lg:px-8"><SectionHead eyebrow="Common questions" title="Clear answers before we arrive." copy="Need something else? Safi, our chat assistant, is ready in the corner." /><Accordion type="single" collapsible className="w-full">{[
        ["Which areas do you serve?","We serve homes and businesses throughout Dar es Salaam. Share your neighbourhood when booking and we’ll confirm availability."],
        ["Is fumigation safe for children and pets?","We select treatments based on your space and explain all preparation, re-entry, and safety steps before work begins."],
        ["Do you bring your own supplies?","Yes. Our team arrives with the professional equipment and products required for the booked service."],
        ["Can you clean outside business hours?","Yes. Office and commercial work can be scheduled around your operating hours to minimise disruption."],
        ["How long does fumigation take?","Timing depends on property size, pest type, and treatment method. We confirm the plan after assessment."],
      ].map(([q,a],i)=><AccordionItem value={`item-${i}`} key={q}><AccordionTrigger className="text-left text-base font-bold">{q}</AccordionTrigger><AccordionContent className="text-base leading-7 text-muted-foreground">{a}</AccordionContent></AccordionItem>)}</Accordion></section>
      <ProofStrip />

      <section className="bg-primary py-20 text-primary-foreground"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:flex-row sm:items-center lg:px-8"><div><p className="text-sm font-bold uppercase tracking-[.18em] text-lime">Ready when you are</p><h2 className="mt-3 max-w-2xl text-4xl font-black sm:text-5xl">Let’s make your space feel immaculate.</h2></div><a href="#booking"><Button size="lg" className="h-12 bg-lime text-navy hover:bg-lime/80">Book a free assessment <ArrowRight /></Button></a></div></section>
    </main>

    <footer className="bg-navy px-5 py-10 text-primary-foreground/70"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center"><div className="flex items-center gap-3"><img src={vanVintoLogo.url} alt="Van Vinto Enterprises LTD" className="h-16 w-20 rounded-md bg-background object-contain p-1" /><div><b className="font-display text-xl text-primary-foreground">VAN VINTO ENTERPRISES LTD</b><p className="mt-1 text-sm">Cleaning & fumigation services • Tanzania</p></div></div><div className="flex gap-2"><Button size="icon" variant="outline" className="border-primary-foreground/20 bg-transparent" aria-label="Instagram"><Instagram /></Button><Button size="icon" variant="outline" className="border-primary-foreground/20 bg-transparent" aria-label="Facebook"><Facebook /></Button><Button size="icon" variant="outline" className="border-primary-foreground/20 bg-transparent" aria-label="WhatsApp"><MessageCircle /></Button></div><div className="flex items-center gap-4"><Link to="/auth" className="inline-flex items-center gap-1.5 text-xs font-semibold transition hover:text-lime"><UserRound className="size-3.5" />Admin login</Link><p className="text-xs">© 2026 Van Vinto Enterprises LTD. All rights reserved.</p></div></div></footer>

    <div className="fixed bottom-5 right-4 z-50 sm:bottom-7 sm:right-7">
      {chatOpen && <div className="mb-3 flex h-[520px] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-lg border bg-background shadow-2xl animate-reveal"><div className="flex items-center justify-between bg-navy p-4 text-primary-foreground"><div className="flex items-center gap-3"><img src={bot} alt="Safi cleaning assistant" className="size-11 rounded-full bg-lime object-contain" /><div><b className="block">Safi</b><span className="flex items-center gap-1 text-xs text-primary-foreground/65"><span className="size-2 rounded-full bg-lime"/>Online now</span></div></div><Button size="icon-sm" variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10" onClick={()=>setChatOpen(false)} aria-label="Close chat"><X /></Button></div><Conversation className="min-h-0"><ConversationContent className="gap-4">{messages.map((m,i)=><Message from={i%2===0 ? "assistant":"user"} key={`${i}-${m}`}><MessageContent className={i%2===1 ? "bg-primary text-primary-foreground" : ""}><MessageResponse>{m}</MessageResponse></MessageContent></Message>)}</ConversationContent></Conversation><div className="border-t p-3"><PromptInput onSubmit={sendChat}><PromptInputTextarea placeholder="Ask Safi a question…" /><PromptInputFooter className="justify-end"><PromptInputSubmit /></PromptInputFooter></PromptInput></div></div>}
      <Button onClick={()=>setChatOpen(!chatOpen)} className="animate-pulse-ring ml-auto size-17 rounded-full bg-lime p-0 text-navy shadow-2xl transition hover:scale-105 hover:bg-lime/90" aria-label="Chat with Safi"><img src={bot} alt="" className="size-16 object-contain" /></Button>
    </div>
  </div>;
}