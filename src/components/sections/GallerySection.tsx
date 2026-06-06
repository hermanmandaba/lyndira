import FadeUp from "@/components/ui/FadeUp";
import SectionTag from "@/components/ui/SectionTag";
import { GALLERY_ITEMS } from "@/data";

export default function GallerySection() {
  return (
    <section id="galerie" className="bg-surface py-32 px-6 md:px-16">
      <FadeUp>
        <SectionTag>Portfolio</SectionTag>
      </FadeUp>
      <FadeUp>
        <h2 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.1] mb-16 text-ink">
          Notre <em className="italic text-gold">galerie</em>
        </h2>
      </FadeUp>

      <FadeUp>
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4 [grid-auto-rows:200px]">
          {GALLERY_ITEMS.map((item, i) => (
            <div
              key={i}
              className={`border border-[rgba(184,146,42,0.25)] overflow-hidden relative cursor-pointer hover:border-gold hover:shadow-lg transition-all duration-350 group${item.tall ? " row-span-2" : ""}${item.wide ? " col-span-1 md:col-span-2" : ""}`}
            >
              <div
                className="w-full h-full flex items-center justify-center group-hover:scale-[1.06] transition-transform duration-500"
                style={{ background: item.bg, fontSize: item.tall ? "5rem" : "3rem" }}
              >
                {item.emoji}
              </div>
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-350 flex items-end p-5"
                style={{
                  background:
                    "linear-gradient(to top, rgba(28,25,23,0.75) 0%, transparent 60%)",
                }}
              >
                <span className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-gold-light">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </FadeUp>
    </section>
  );
}
