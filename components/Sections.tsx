import { Target, Eye, ArrowUpRight } from "lucide-react";
import Button from "./Button";
import TemplatePreview from "./TemplatePreview";
import { LYNK_URL, BRAND } from "@/lib/config";
import { TEMPLATES, CATEGORIES, FEATURES } from "@/lib/data";

function Heading({ title, text, center = false }: { title: string; text: string; center?: boolean }) {
  return (
    <div className={`max-w-xl ${center ? "mx-auto text-center" : ""}`}>
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
      <p className="mt-4 text-lg leading-relaxed text-ink/60">{text}</p>
    </div>
  );
}

const wrap = "mx-auto max-w-6xl px-5 sm:px-8";

export function Featured() {
  return (
    <section id="templates" className="py-24 sm:py-32">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading title="Featured templates" text="Our most popular designs, each one tested on mobile and desktop." />
          <Button variant="ghost">Browse all templates</Button>
        </div>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {TEMPLATES.map((t) => (
            <article key={t.id} className="group rounded-3xl bg-white p-3 shadow-soft ring-1 ring-ink/5 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
              <div className="overflow-hidden rounded-2xl bg-mist p-5">
                <TemplatePreview variant={t.variant} accent={t.accent} bg={t.bg} className="shadow-soft transition duration-500 group-hover:scale-[1.04]" />
              </div>
              <div className="p-4 pb-3">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-bold">{t.name}</h3>
                  <span className="shrink-0 rounded-full bg-brand-soft px-3 py-1 text-sm font-semibold text-brand">{t.price}</span>
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/60">{t.desc}</p>
                <a href={LYNK_URL} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                  View Template <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Categories() {
  return (
    <section className="bg-mist py-24 sm:py-32">
      <div className={wrap}>
        <Heading center title="A template for every kind of site" text="Start from the category that matches what you are building." />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map(({ name, count, icon: Icon }) => (
            <a key={name} href={LYNK_URL} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 rounded-2xl bg-white p-5 shadow-soft transition hover:shadow-lift">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white"><Icon className="h-6 w-6" /></span>
              <span className="flex-1"><span className="block font-display text-lg font-bold">{name}</span><span className="text-sm text-ink/55">{count} templates</span></span>
              <ArrowUpRight className="h-5 w-5 text-ink/30 transition group-hover:text-brand" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section className="py-24 sm:py-32">
      <div className={`${wrap} grid gap-14 lg:grid-cols-[1fr_1.4fr]`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Heading title="Why choose us" text="We build templates the way we would want to buy them: polished, flexible, and fair." />
        </div>
        <div className="divide-y divide-ink/10">
          {FEATURES.map(({ title, desc, icon: Icon }) => (
            <div key={title} className="flex gap-5 py-7 first:pt-0">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink text-white"><Icon className="h-5 w-5" /></span>
              <div><h3 className="font-display text-xl font-bold">{title}</h3><p className="mt-1.5 max-w-md leading-relaxed text-ink/60">{desc}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="bg-ink py-24 text-white sm:py-32">
      <div className={`${wrap} grid gap-14 lg:grid-cols-2`}>
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">Practical websites, made with care.</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/65">
            {BRAND.name} is a digital studio that turns good web design into ready-to-use templates. We believe a professional online presence should not need a big budget or a long project.
          </p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/65">Every template is built for quality first, then simplicity, so you spend your time on your content instead of your layout.</p>
        </div>
        <div className="grid gap-4 self-center">
          {[
            { icon: Eye, t: "Our vision", d: "A web where anyone can launch a beautiful, credible website in a day." },
            { icon: Target, t: "Our goal", d: "Deliver practical, high-quality templates at prices small businesses and creators can afford." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="rounded-3xl bg-white/[.06] p-7 ring-1 ring-white/10">
              <Icon className="h-6 w-6 text-[#7C8FFF]" />
              <h3 className="mt-4 font-display text-xl font-bold">{t}</h3>
              <p className="mt-2 leading-relaxed text-white/65">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-brand px-6 py-16 text-center text-white sm:px-12 sm:py-24">
        <h2 className="mx-auto max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">Ready to Build Your Online Presence?</h2>
        <p className="mx-auto mt-5 max-w-md text-lg text-white/75">Choose a template today and have your website live by tomorrow.</p>
        <div className="mt-9"><Button variant="light" size="lg">Get Your Template</Button></div>
      </div>
    </section>
  );
}
