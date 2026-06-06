import { HERO_STATS } from "@/data";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden px-6 md:px-16"
    >
      {/* Backgrounds */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 70% 40%, rgba(184,146,42,0.12) 0%, transparent 55%), radial-gradient(ellipse at 15% 80%, rgba(139,69,19,0.08) 0%, transparent 50%), #FFFFFF",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #B8922A 0, #B8922A 1px, transparent 0, transparent 50%)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Hero content */}
      <div className="relative z-10 max-w-[700px] animate-[fadeUp_0.9s_ease_forwards]">
        <div className="flex items-center gap-4 font-sans text-[0.65rem] tracking-[0.35em] uppercase text-gold mb-6">
          <span className="w-10 h-px bg-gold inline-block" />
          Collection 2025
        </div>
        <h1 className="font-serif text-[clamp(3.5rem,7vw,6rem)] font-light leading-[1.05] mb-6 tracking-tight text-ink">
          L&apos;élégance
          <br />
          <em className="italic text-gold">africaine</em>
          <br />
          réinventée
        </h1>
        <p className="font-serif text-[1.15rem] font-light text-ink/55 mb-12 leading-[1.7] italic">
          Mode, beauté et solutions numériques — une marque africaine née pour
          inspirer le monde.
        </p>
        <div className="flex gap-6 flex-wrap">
          <a
            href="#boutique"
            className="bg-gold text-surface px-10 py-[0.9rem] font-sans text-[0.65rem] tracking-[0.2em] uppercase no-underline hover:bg-gold-light hover:-translate-y-0.5 transition-all duration-300 inline-block"
          >
            Découvrir la collection
          </a>
          <a
            href="#contact"
            className="bg-transparent text-ink border border-ink/25 px-10 py-[0.9rem] font-sans text-[0.65rem] tracking-[0.2em] uppercase no-underline hover:border-gold hover:text-gold transition-all duration-300 inline-block"
          >
            Nous contacter
          </a>
        </div>
      </div>

      {/* Stats (right side) */}
      <div className="hidden lg:flex absolute right-16 top-1/2 -translate-y-1/2 flex-col gap-3 items-end z-10">
        {HERO_STATS.map((stat, i) => (
          <div key={stat.label}>
            <div className="text-right">
              <div className="font-serif text-[2.5rem] font-light text-gold leading-none">
                {stat.num}
              </div>
              <div className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-muted">
                {stat.label}
              </div>
            </div>
            {i < HERO_STATS.length - 1 && (
              <div className="w-px h-10 bg-gold/30 ml-auto mt-3" />
            )}
          </div>
        ))}
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-muted">
          Défiler
        </span>
        <div
          className="w-px h-[50px] animate-[scrollAnim_2s_ease-in-out_infinite]"
          style={{ background: "linear-gradient(to bottom, #B8922A, transparent)" }}
        />
      </div>
    </section>
  );
}
