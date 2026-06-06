"use client";

import { useState } from "react";
import FadeUp from "@/components/ui/FadeUp";
import SectionTag from "@/components/ui/SectionTag";
import { CONTACT_INFO, SOCIAL_LINKS } from "@/data";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [toast, setToast] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) {
      alert("Veuillez remplir tous les champs requis.");
      return;
    }
    const text = encodeURIComponent(
      `*Nouveau message LYNDIRA*\n\n*Nom:* ${form.name}\n*Email:* ${form.email}\n*Téléphone:* ${form.phone}\n\n*Message:*\n${form.message}`
    );
    window.open(`https://wa.me/236XXXXXXXX?text=${text}`, "_blank");
    setToast(true);
    setTimeout(() => setToast(false), 4000);
    setForm({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="bg-surface-3 py-32 px-6 md:px-16 relative">
      <FadeUp>
        <SectionTag>Parlons</SectionTag>
      </FadeUp>
      <FadeUp>
        <h2 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.1] mb-0 text-ink">
          Entrons en <em className="italic text-gold">contact</em>
        </h2>
      </FadeUp>

      <div className="grid md:grid-cols-2 gap-16 md:gap-24 mt-16">
        {/* Left info */}
        <FadeUp>
          <p className="font-serif italic text-[1.05rem] text-ink/60 leading-[1.8] mb-10">
            Vous avez un projet mode, beauté ou numérique ? Nous sommes à votre
            écoute. Contactez-nous via WhatsApp ou remplissez le formulaire.
          </p>
          {CONTACT_INFO.map((info) => (
            <div key={info.label} className="flex gap-4 mb-6 items-start">
              <div className="w-9 h-9 border border-[rgba(184,146,42,0.4)] bg-surface flex items-center justify-center flex-shrink-0 text-[1rem]">
                {info.icon}
              </div>
              <div>
                <div className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-gold mb-1">
                  {info.label}
                </div>
                <div className="font-serif text-[0.95rem] text-ink/75">{info.value}</div>
              </div>
            </div>
          ))}
          <div className="flex gap-3 mt-10 flex-wrap">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2 px-5 py-2 border font-sans text-[0.6rem] tracking-[0.15em] uppercase no-underline transition-all duration-300 ${
                  s.whatsapp
                    ? "bg-[#25D366] border-[#25D366] text-white hover:bg-[#1aab53]"
                    : "border-ink/15 text-ink hover:border-gold hover:text-gold"
                }`}
              >
                {s.label}
              </a>
            ))}
          </div>
        </FadeUp>

        {/* Right form */}
        <FadeUp delay={0.15}>
          <div className="grid grid-cols-2 gap-4 mb-5">
            <div>
              <label className="block font-sans text-[0.6rem] tracking-[0.2em] uppercase text-muted mb-2">
                Nom complet
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Votre nom"
                className="w-full bg-surface border border-[rgba(184,146,42,0.35)] text-ink px-4 py-3 font-sans text-[0.85rem] outline-none focus:border-gold transition-colors duration-300 placeholder:text-muted/60"
              />
            </div>
            <div>
              <label className="block font-sans text-[0.6rem] tracking-[0.2em] uppercase text-muted mb-2">
                Téléphone
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+236 XX XX XX XX"
                className="w-full bg-surface border border-[rgba(184,146,42,0.35)] text-ink px-4 py-3 font-sans text-[0.85rem] outline-none focus:border-gold transition-colors duration-300 placeholder:text-muted/60"
              />
            </div>
          </div>
          <div className="mb-5">
            <label className="block font-sans text-[0.6rem] tracking-[0.2em] uppercase text-muted mb-2">
              Adresse email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="votre@email.com"
              className="w-full bg-surface border border-[rgba(184,146,42,0.35)] text-ink px-4 py-3 font-sans text-[0.85rem] outline-none focus:border-gold transition-colors duration-300 placeholder:text-muted/60"
            />
          </div>
          <div className="mb-5">
            <label className="block font-sans text-[0.6rem] tracking-[0.2em] uppercase text-muted mb-2">
              Votre message
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Décrivez votre projet ou besoin..."
              className="w-full h-[120px] resize-none bg-surface border border-[rgba(184,146,42,0.35)] text-ink px-4 py-3 font-sans text-[0.85rem] outline-none focus:border-gold transition-colors duration-300 placeholder:text-muted/60"
            />
          </div>
          <button
            onClick={handleSubmit}
            className="w-full bg-gold text-surface border-none py-4 font-sans text-[0.65rem] tracking-[0.2em] uppercase cursor-pointer hover:bg-gold-light transition-all duration-300 mt-2"
          >
            Envoyer le message
          </button>
        </FadeUp>
      </div>

      {/* Toast */}
      <div
        className={`fixed bottom-8 right-8 bg-gold text-surface px-6 py-4 font-sans text-[0.75rem] tracking-[0.1em] z-[999] transition-all duration-400 shadow-lg ${
          toast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[100px] pointer-events-none"
        }`}
      >
        Message envoyé ! Nous vous répondrons sous 24h. ✓
      </div>
    </section>
  );
}
