import FadeUp from "@/components/ui/FadeUp";
import SectionTag from "@/components/ui/SectionTag";
import { SERVICES } from "@/data";

export default function ServicesSection() {
  return (
    <section id="services" className="bg-surface-3 py-32 px-6 md:px-16">
      <FadeUp>
        <SectionTag>Numérique & Digital</SectionTag>
      </FadeUp>
      <FadeUp>
        <h2 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.1] mb-4 text-ink">
          Services <em className="italic text-gold">numériques</em>
        </h2>
      </FadeUp>
      <FadeUp>
        <p className="font-serif italic text-ink/55 text-[1rem] max-w-[500px] mb-16">
          Nous accompagnons votre transformation numérique avec des solutions
          sur mesure, pensées pour l&apos;Afrique.
        </p>
      </FadeUp>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((service, i) => (
          <FadeUp
            key={service.num}
            delay={i * 0.1}
            className="border border-[rgba(184,146,42,0.3)] bg-surface p-10 relative overflow-hidden hover:bg-surface-2 hover:border-gold hover:shadow-md transition-all duration-350 group"
          >
            {/* Top gradient line on hover */}
            <div
              className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-350"
              style={{ background: "linear-gradient(to right, transparent, #B8922A, transparent)" }}
            />
            <div className="absolute top-6 right-8 font-serif text-[3rem] font-light text-[rgba(184,146,42,0.18)] leading-none">
              {service.num}
            </div>
            <div className="text-[1.8rem] mb-5">{service.icon}</div>
            <div className="font-serif text-[1.3rem] mb-3 text-ink">{service.name}</div>
            <div className="font-sans text-[0.8rem] text-muted leading-[1.7] mb-6">
              {service.desc}
            </div>
            <ul className="list-none mb-8">
              {service.features.map((feature) => (
                <li
                  key={feature}
                  className="font-sans text-[0.75rem] text-ink/60 py-1 border-b border-ink/8 flex items-center gap-2 last:border-0"
                >
                  <span className="text-gold font-sans text-[0.8rem]">—</span>
                  {feature}
                </li>
              ))}
            </ul>
            <a
              href={`https://wa.me/236XXXXXXXX?text=${service.waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gold text-gold px-6 py-2 font-sans text-[0.6rem] tracking-[0.15em] uppercase no-underline hover:bg-gold hover:text-surface transition-all duration-300 inline-block"
            >
              Demander un devis
            </a>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
