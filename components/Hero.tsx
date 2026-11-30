import { Check, Star } from "lucide-react";
import Button from "./Button";
import TemplatePreview from "./TemplatePreview";
import { TEMPLATES } from "@/lib/data";

export default function Hero() {
  const [a, b, c] = [TEMPLATES[0], TEMPLATES[2], TEMPLATES[4]];
  return (
    <section id="home" className="relative overflow-hidden bg-mist pt-32 sm:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-28">
        <div className="animate-rise">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-ink/70 shadow-soft">
            <Star className="h-4 w-4 fill-brand text-brand" /> 50+ templates, ready to publish
          </p>
          <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.5rem]">
            Build Your Website, <br className="hidden sm:block" />Faster &amp; Smarter.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/65">
            Professionally designed website templates for business, portfolio, store, and more. Pick one, make it yours, and go live.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button size="lg">Explore Templates</Button>
            <a href="#templates" className="rounded-full px-4 py-3 text-sm font-semibold text-ink/70 transition hover:text-ink">See featured</a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/60">
            {["One-time payment", "Fully responsive", "Instant access"].map((t) => (
              <li key={t} className="flex items-center gap-1.5"><Check className="h-4 w-4 text-brand" />{t}</li>
            ))}
          </ul>
        </div>

        {/* Mockup stack */}
        <div className="relative mx-auto h-[360px] w-full max-w-[520px] animate-rise [animation-delay:.15s] sm:h-[440px]">
          <div className="absolute left-0 top-10 w-[62%] -rotate-6"><TemplatePreview {...b} className="shadow-lift" /></div>
          <div className="absolute right-0 top-0 w-[62%] rotate-6"><TemplatePreview {...c} className="shadow-lift" /></div>
          <div className="absolute inset-x-[14%] bottom-0 z-10 animate-drift"><TemplatePreview {...a} className="shadow-lift" /></div>
          <div className="absolute -left-2 bottom-24 z-20 hidden items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-lift sm:flex">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-soft"><Check className="h-4 w-4 text-brand" /></span>
            <span className="text-sm font-semibold">Live in minutes</span>
          </div>
        </div>
      </div>
    </section>
  );
}
