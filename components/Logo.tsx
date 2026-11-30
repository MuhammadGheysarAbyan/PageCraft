import { BRAND } from "@/lib/config";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className="flex items-center gap-2.5" aria-label={BRAND.name}>
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand">
        <span className="grid grid-cols-2 gap-[3px]">
          <i className="h-2 w-2 rounded-[3px] bg-white" /><i className="h-2 w-2 rounded-[3px] bg-white/50" />
          <i className="h-2 w-2 rounded-[3px] bg-white/50" /><i className="h-2 w-2 rounded-[3px] bg-white" />
        </span>
      </span>
      <span className={`font-display text-xl font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>{BRAND.name}</span>
    </a>
  );
}
