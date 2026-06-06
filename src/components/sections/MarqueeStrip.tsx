import { MARQUEE_ITEMS } from "@/data";

export default function MarqueeStrip() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="bg-gold py-3 overflow-hidden whitespace-nowrap">
      <div className="inline-flex animate-marquee">
        {items.map((item, i) => (
          <span
            key={i}
            className="font-sans text-[0.6rem] tracking-[0.25em] uppercase text-surface px-8"
          >
            {item}
            <span className="text-surface/50 ml-8">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
