import { Instagram, Twitter, Youtube, Mail } from "lucide-react";
import Logo from "./Logo";
import { BRAND, NAV_LINKS, SOCIALS } from "@/lib/config";

const icons: Record<string, React.ElementType> = { Instagram, Twitter, YouTube: Youtube };

export default function Footer() {
  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs leading-relaxed text-white/60">{BRAND.description}</p>
        </div>
        <div>
          <h4 className="font-display font-bold">Navigate</h4>
          <ul className="mt-4 space-y-3 text-white/60">
            {NAV_LINKS.map((l) => <li key={l.href}><a href={l.href} className="transition hover:text-white">{l.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-display font-bold">Get in touch</h4>
          <a href="mailto:hello@kanvaz.id" className="mt-4 flex items-center gap-2 text-white/60 transition hover:text-white"><Mail className="h-4 w-4" />hello@kanvaz.id</a>
          <div className="mt-5 flex gap-3">
            {SOCIALS.map((s) => {
              const Icon = icons[s.label];
              return <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-brand"><Icon className="h-4 w-4" /></a>;
            })}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-white/45">© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</div>
    </footer>
  );
}
