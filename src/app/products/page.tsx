"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/fade-in";
import { BottleSVG } from "@/components/bottle-svg";
import { Droplets, Check } from "lucide-react";

const products = [
  {
    variant: "standard" as const,
    name: "Classic Pure",
    tagline: "Daily Premium",
    sizes: ["500ml", "1L", "2L", "5L"],
    usage: "Everyday hydration, homes, gyms, offices",
    packaging: "Food-grade recyclable PET",
    minerals: { calcium: "20mg/L", magnesium: "8mg/L", potassium: "3mg/L", ph: "7.2" },
    features: ["BIS-certified", "100% recyclable", "Tamper-evident seal", "UV-treated"],
  },
  {
    variant: "slim" as const,
    name: "Élégance",
    tagline: "Hotels & Cafes",
    sizes: ["330ml", "750ml"],
    usage: "Fine dining, boutique hotels, premium cafes, boardrooms",
    packaging: "Slim premium PET with metallic label",
    minerals: { calcium: "20mg/L", magnesium: "8mg/L", potassium: "3mg/L", ph: "7.2" },
    features: ["Designer bottle", "Premium label", "Custom branding available", "Minimum order: 500 units"],
  },
  {
    variant: "glass" as const,
    name: "Pristine Reserve",
    tagline: "Luxury Edition",
    sizes: ["750ml Glass"],
    usage: "Luxury events, weddings, collectors, gifting",
    packaging: "Hand-finished glass with embossed logo",
    minerals: { calcium: "20mg/L", magnesium: "8mg/L", potassium: "3mg/L", ph: "7.2" },
    features: ["Reusable glass", "Limited edition", "Gift-ready packaging", "Certificate of origin"],
  },
];

export default function ProductsPage() {
  const [active, setActive] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <div>
      <section className="relative pt-48 md:pt-60 pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #1a3a5c 0%, #2d5a7b 50%, #4a8baa 100%)" }} />
        <div className="hero-gradient absolute inset-0" />
        <div className="relative z-10 max-w-4xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20 text-center pt-20 pb-10">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-xs uppercase tracking-[0.3em] text-glacier/60 mb-4">The Collection</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="font-serif text-3xl md:text-5xl text-white font-semibold mb-6">Our Products</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="text-white/60 text-lg max-w-xl mx-auto">
            Three expressions of Himalayan purity, each crafted for a different moment.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {products.map((product, i) => (
              <FadeIn key={product.variant} delay={i * 0.15}>
                <motion.div
                  onHoverStart={() => setHoveredCard(i)}
                  onHoverEnd={() => setHoveredCard(null)}
                  onClick={() => setActive(i)}
                  className={`relative rounded-3xl p-10 flex flex-col items-center text-center cursor-pointer transition-all duration-500 ${active === i ? "bg-ice ring-2 ring-glacier/30" : "bg-mist hover:bg-ice"
                    }`}
                >
                  <div className="absolute top-6 right-6">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-stone bg-white px-3 py-1.5 rounded-full">
                      {product.tagline}
                    </span>
                  </div>
                  <div className="h-64 flex items-center justify-center mb-6">
                    <BottleSVG variant={product.variant} isHovered={hoveredCard === i} />
                  </div>
                  <h3 className="font-serif text-2xl text-himalaya mb-2">{product.name}</h3>
                  <p className="text-sm text-stone">{product.sizes.join(" / ")}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <div className="bg-mist rounded-3xl p-10 lg:p-16">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-stone mb-3">{products[active].tagline}</p>
                  <h2 className="font-serif text-3xl md:text-4xl text-himalaya mb-4">{products[active].name}</h2>
                  <p className="text-stone mb-6">{products[active].usage}</p>
                  <p className="text-sm text-stone/70 mb-8">{products[active].packaging}</p>

                  <h4 className="text-xs uppercase tracking-[0.2em] text-stone mb-4">Features</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {products[active].features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm text-himalaya">
                        <Check className="w-4 h-4 text-glacier-dark" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-[0.2em] text-stone mb-6">Mineral Composition</h4>
                  <div className="space-y-4">
                    {Object.entries(products[active].minerals).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between p-4 bg-white rounded-xl">
                        <div className="flex items-center gap-3">
                          <Droplets className="w-4 h-4 text-glacier-dark" />
                          <span className="text-sm capitalize text-himalaya">{key === "ph" ? "pH Level" : key}</span>
                        </div>
                        <span className="font-serif text-himalaya">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
