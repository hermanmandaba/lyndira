export default function Footer() {
  return (
    <footer className="bg-ink border-t border-[rgba(184,146,42,0.2)] py-12 px-6 md:px-16">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 flex-wrap">
        <div className="font-serif text-[1.3rem] font-light tracking-[0.15em] text-gold">
          <em className="font-semibold not-italic">L</em>YNDIRA
        </div>
        <div className="font-sans text-[0.65rem] tracking-[0.1em] text-surface-2/60">
          © 2025 LYNDIRA African Fashion — Tous droits réservés
        </div>
        <div className="flex gap-6">
          {[
            { href: "#hero", label: "Accueil" },
            { href: "#about", label: "À propos" },
            { href: "#boutique", label: "Boutique" },
            { href: "#contact", label: "Contact" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-[0.6rem] tracking-[0.15em] uppercase text-surface-2/50 no-underline hover:text-gold transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
