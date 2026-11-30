import type { Variant } from "@/lib/data";

type Props = { variant: Variant; accent: string; bg: string; className?: string };

const Line = ({ w, c = "#0D1B2A", o = 0.85, h = 6 }: { w: string; c?: string; o?: number; h?: number }) => (
  <div className="rounded-full" style={{ width: w, height: h, background: c, opacity: o }} />
);

/** Mockup template berbasis CSS: data dummy, tanpa gambar eksternal. */
export default function TemplatePreview({ variant, accent, bg, className = "" }: Props) {
  const Pill = () => <div className="rounded-full" style={{ background: accent, width: 44, height: 14 }} />;
  const Box = ({ r = 8, o = 1, c = accent }: { r?: number; o?: number; c?: string }) => (
    <div className="h-full w-full" style={{ background: c, opacity: o, borderRadius: r }} />
  );

  const body = {
    business: (
      <div className="grid flex-1 grid-cols-2 items-center gap-4 p-5">
        <div className="space-y-2.5"><Line w="90%" h={10} /><Line w="70%" h={10} /><Line w="85%" o={0.3} /><Line w="60%" o={0.3} /><Pill /></div>
        <div className="h-24"><Box r={14} o={0.9} /></div>
      </div>
    ),
    portfolio: (
      <div className="flex-1 space-y-3 p-5">
        <Line w="65%" h={14} /><Line w="40%" h={14} o={0.25} />
        <div className="grid h-20 grid-cols-3 gap-2"><Box o={0.95} /><Box o={0.5} /><Box c="#0D1B2A" o={0.8} /></div>
      </div>
    ),
    shop: (
      <div className="flex-1 space-y-3 p-5">
        <div className="flex items-center justify-between"><Line w="35%" h={8} /><Pill /></div>
        <div className="grid h-24 grid-cols-4 gap-2">
          {[1, 0.6, 0.8, 0.45].map((o, i) => (
            <div key={i} className="flex flex-col gap-1.5"><div className="flex-1"><Box o={o} /></div><Line w="80%" h={4} o={0.4} /><Line w="50%" h={4} o={0.8} c={accent} /></div>
          ))}
        </div>
      </div>
    ),
    edu: (
      <div className="flex-1 space-y-3 p-5">
        <Line w="55%" h={10} /><Line w="75%" o={0.3} />
        <div className="grid h-20 grid-cols-3 gap-2">
          {[0.9, 0.55, 0.3].map((o, i) => (
            <div key={i} className="flex flex-col justify-end gap-1.5 rounded-lg bg-white p-2 shadow-sm"><div className="h-8"><Box r={6} o={o} /></div><Line w="80%" h={4} /><Line w="55%" h={4} o={0.3} /></div>
          ))}
        </div>
      </div>
    ),
    landing: (
      <div className="flex flex-1 flex-col items-center justify-center gap-2.5 p-5">
        <Line w="70%" h={11} /><Line w="45%" h={11} /><Line w="55%" o={0.3} />
        <Pill />
        <div className="mt-2 flex w-full gap-2">{[0.9, 0.5, 0.25].map((o, i) => <div key={i} className="h-8 flex-1"><Box o={o} r={8} /></div>)}</div>
      </div>
    ),
    personal: (
      <div className="flex flex-1 items-center gap-4 p-5">
        <div className="h-16 w-16 shrink-0 rounded-full" style={{ background: accent }} />
        <div className="flex-1 space-y-2.5"><Line w="60%" h={10} /><Line w="90%" o={0.3} /><Line w="75%" o={0.3} /><div className="flex gap-1.5"><Pill /><Pill /></div></div>
      </div>
    ),
  }[variant];

  return (
    <div aria-hidden className={`flex aspect-[4/3] flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-ink/5 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-ink/5 px-3 py-2">
        {["#FF6B6B", "#FFC53D", "#3DD68C"].map((c) => <i key={c} className="h-2 w-2 rounded-full" style={{ background: c, opacity: 0.8 }} />)}
        <div className="ml-2 h-3 w-24 rounded-full bg-ink/5" />
      </div>
      <div className="flex flex-1 flex-col" style={{ background: bg }}>
        <div className="flex items-center justify-between px-5 pt-3"><Line w="18%" h={6} c={accent} o={1} /><div className="flex gap-2"><Line w="14px" h={4} o={0.3} /><Line w="14px" h={4} o={0.3} /><Line w="14px" h={4} o={0.3} /></div></div>
        {body}
      </div>
    </div>
  );
}
