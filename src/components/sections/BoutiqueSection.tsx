"use client";

import { useState } from "react";
import FadeUp from "@/components/ui/FadeUp";
import SectionTag from "@/components/ui/SectionTag";
import { CATEGORIES, PRODUCTS } from "@/data";

export default function BoutiqueSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = PRODUCTS.filter(
    (p) => activeCategory === "all" || p.cat === activeCategory
  );

  return (
    <section id="boutique" className="bg-surface py-32 px-6 md:px-16">
      <FadeUp>
        <SectionTag>Collection</SectionTag>
      </FadeUp>
      <FadeUp>
        <h2 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.1] mb-0 text-ink">
          Notre <em className="italic text-gold">boutique</em>
        </h2>
      </FadeUp>

      {/* Category filters */}
      <FadeUp className="flex gap-3 mt-10 mb-10 flex-wrap">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`border px-6 py-2 font-sans text-[0.6rem] tracking-[0.2em] uppercase cursor-pointer transition-all duration-300 ${
              activeCategory === cat.key
                ? "bg-gold text-surface border-gold"
                : "bg-transparent text-ink border-[rgba(184,146,42,0.4)] hover:bg-gold hover:text-surface hover:border-gold"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </FadeUp>

      {/* Products grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((product, i) => (
          <FadeUp
            key={product.name}
            delay={i * 0.07}
            className="bg-surface-2 border border-[rgba(184,146,42,0.25)] overflow-hidden hover:border-gold hover:-translate-y-1 hover:shadow-lg transition-all duration-350 cursor-pointer group"
          >
            {/* Image */}
            <div className="aspect-[3/4] relative overflow-hidden">
              <div
                className="w-full h-full flex items-center justify-center text-[4rem] group-hover:scale-105 transition-transform duration-500"
                style={{ background: product.bg }}
              >
                {product.emoji}
              </div>
              {product.badge && (
                <div
                  className="absolute top-4 left-4 py-1 px-3 font-sans text-[0.55rem] tracking-[0.15em] uppercase text-surface"
                  style={{ backgroundColor: product.badgeBg ?? "#B8922A" }}
                >
                  {product.badge}
                </div>
              )}
            </div>
            {/* Info */}
            <div className="p-5">
              <div className="font-serif text-[1.1rem] mb-1 text-ink">{product.name}</div>
              <div className="font-sans text-[0.75rem] text-muted mb-4 leading-[1.5]">
                {product.desc}
              </div>
              <div className="flex items-center justify-between">
                <div className="font-serif text-[1.3rem] text-gold">
                  {product.price}{" "}
                  <span className="font-sans text-[0.7rem] text-muted">FCFA</span>
                </div>
                <a
                  href={`https://wa.me/236XXXXXXXX?text=Je%20voudrais%20commander%20${encodeURIComponent(product.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] text-white px-4 py-2 font-sans text-[0.6rem] tracking-[0.1em] uppercase no-underline flex items-center gap-1 hover:bg-[#1aab53] hover:-translate-y-px transition-all duration-300"
                >
                  🟢 Commander
                </a>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
