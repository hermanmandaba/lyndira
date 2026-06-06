import FadeUp from "@/components/ui/FadeUp";
import SectionTag from "@/components/ui/SectionTag";
import { TESTIMONIALS } from "@/data";

export default function TestimonialsSection() {
  return (
    <section id="temoignages" className="bg-surface-2 py-24 px-6 md:px-16">
      <FadeUp>
        <SectionTag>Avis clients</SectionTag>
      </FadeUp>
      <FadeUp>
        <h2 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.1] mb-12 text-ink">
          Ce qu&apos;ils disent
          <br />
          de <em className="italic text-gold">LYNDIRA</em>
        </h2>
      </FadeUp>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <FadeUp
            key={t.name}
            delay={i * 0.1}
            className="border border-[rgba(184,146,42,0.3)] bg-surface p-8 relative shadow-sm hover:shadow-md hover:border-gold transition-all duration-300"
          >
            {/* Opening quote */}
            <span className="absolute top-2 left-6 font-serif text-[5rem] text-[rgba(184,146,42,0.2)] leading-none">
              &ldquo;
            </span>
            <div className="text-gold text-[0.9rem] mb-4">★★★★★</div>
            <p className="font-serif text-[1rem] font-light italic leading-[1.7] text-ink/70 mb-6 pt-8">
              {t.text}
            </p>
            <div className="flex items-center gap-3">
              <div className="w-[38px] h-[38px] rounded-full bg-gold flex items-center justify-center font-sans text-[0.7rem] font-light text-surface flex-shrink-0">
                {t.initials}
              </div>
              <div>
                <div className="font-sans text-[0.75rem] tracking-[0.1em] uppercase text-ink">
                  {t.name}
                </div>
                <div className="font-sans text-[0.65rem] text-muted">{t.loc}</div>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
