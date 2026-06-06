import FadeUp from "@/components/ui/FadeUp";
import SectionTag from "@/components/ui/SectionTag";
import { VALUES } from "@/data";

export default function AboutSection() {
  return (
    <section id="about" className="bg-surface-2 py-32 px-6 md:px-16">
      <FadeUp>
        <SectionTag>Notre histoire</SectionTag>
      </FadeUp>

      <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center mt-16">
        {/* Visual */}
        <FadeUp className="relative">
          <div className="aspect-[3/4] bg-surface-3 border border-[rgba(184,146,42,0.3)] relative overflow-hidden">
            <div
              className="w-full h-full flex items-center justify-center text-[8rem]"
              style={{
                background:
                  "linear-gradient(135deg,#1a0a05 0%,#3d1a0a 40%,#8B4513 70%,#C9A84C 100%)",
                filter: "contrast(1.1)",
              }}
            >
              👗
            </div>
          </div>
          {/* Accent frame */}
          <div className="hidden md:block absolute top-[-1.5rem] right-[-1.5rem] w-[60%] h-[60%] border border-[rgba(184,146,42,0.3)] -z-10" />
          {/* Badge */}
          <div className="absolute bottom-8 -left-8 bg-gold text-surface p-6 w-[140px]">
            <div className="font-serif text-[2.5rem] font-light leading-none">2022</div>
            <div className="font-sans text-[0.6rem] tracking-[0.1em] uppercase mt-1">
              Fondée à Bangui
            </div>
          </div>
        </FadeUp>

        {/* Text */}
        <FadeUp delay={0.15}>
          <h2 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.1] mb-6 text-ink">
            Une vision née au
            <br />
            <em className="italic text-gold">cœur de l&apos;Afrique</em>
          </h2>
          <p className="font-serif text-[1.05rem] font-light italic leading-[1.9] text-ink/65 mb-6">
            LYNDIRA est une marque africaine de mode, beauté et services
            numériques fondée à Bangui, République Centrafricaine. Elle est née
            de la conviction que l&apos;Afrique mérite une mode qui lui ressemble —
            audacieuse, raffinée, authentique.
          </p>
          <p className="font-serif text-[1.05rem] font-light italic leading-[1.9] text-ink/65 mb-6">
            Notre fondatrice a créé LYNDIRA pour marier le génie créatif
            africain avec les standards de l&apos;excellence internationale, tout en
            accompagnant la transformation numérique des entreprises du
            continent.
          </p>
          <p className="font-sans text-[0.85rem] tracking-[0.05em] leading-[1.8] text-ink/80">
            <span className="font-serif text-gold font-normal">Mission :</span>{" "}
            Promouvoir l&apos;élégance africaine tout en accompagnant la
            transformation numérique.
          </p>

          {/* Values */}
          <div className="grid grid-cols-2 gap-4 mt-8">
            {VALUES.map((val) => (
              <div
                key={val.name}
                className="border border-[rgba(184,146,42,0.3)] bg-surface p-5 hover:border-gold hover:bg-[rgba(184,146,42,0.05)] transition-all duration-300 cursor-default"
              >
                <div className="text-[1.2rem] mb-2">{val.icon}</div>
                <div className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-gold mb-1">
                  {val.name}
                </div>
                <div className="font-sans text-[0.8rem] text-muted leading-[1.6]">
                  {val.desc}
                </div>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
