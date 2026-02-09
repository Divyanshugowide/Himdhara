"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/fade-in";
import { FlaskConical, Shield, Droplets, Sparkles, Beaker, Microscope } from "lucide-react";

const steps = [
  { icon: <Droplets className="w-7 h-7" />, title: "Source Collection", desc: "Water is collected from protected Himalayan springs at 3,200m+ altitude, transported in sanitized stainless-steel tankers to our facility." },
  { icon: <FlaskConical className="w-7 h-7" />, title: "Sediment Filtration", desc: "Multi-layer sand and carbon filtration removes all particulate matter while preserving the natural mineral profile of the water." },
  { icon: <Beaker className="w-7 h-7" />, title: "Activated Carbon Treatment", desc: "Granular activated carbon removes organic compounds, chlorine, and any trace contaminants for crystal clarity." },
  { icon: <Shield className="w-7 h-7" />, title: "UV Sterilization", desc: "Ultraviolet light treatment eliminates 99.99% of harmful microorganisms without any chemical additives." },
  { icon: <Sparkles className="w-7 h-7" />, title: "Ozonation", desc: "Medical-grade ozone treatment provides an additional layer of purification and extends shelf life naturally." },
  { icon: <Microscope className="w-7 h-7" />, title: "Lab Testing", desc: "Every batch undergoes rigorous testing at NABL-accredited laboratories for 50+ parameters before release." },
];

const minerals = [
  { name: "Calcium (Ca²⁺)", value: "20 mg/L", benefit: "Bone and dental health" },
  { name: "Magnesium (Mg²⁺)", value: "8 mg/L", benefit: "Muscle and nerve function" },
  { name: "Potassium (K⁺)", value: "3 mg/L", benefit: "Heart rhythm regulation" },
  { name: "Bicarbonate (HCO₃⁻)", value: "85 mg/L", benefit: "Alkalinity balance" },
  { name: "pH Level", value: "7.2", benefit: "Naturally balanced" },
  { name: "TDS", value: "120 ppm", benefit: "Optimal mineral density" },
];

export default function PurityPage() {
  return (
    <div>
      <section className="relative pt-48 md:pt-60 pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #1a3a5c 0%, #2d5a7b 50%, #4a8baa 100%)" }} />
        <div className="hero-gradient absolute inset-0" />
        <div className="relative z-10 max-w-4xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20 text-center pt-20 pb-10">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-xs uppercase tracking-[0.3em] text-glacier/60 mb-4">Purity & Process</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="font-serif text-3xl md:text-5xl text-white font-semibold mb-6">Science meets nature</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="text-white/60 text-lg max-w-xl mx-auto">
            A meticulous 6-step process that preserves what nature created while ensuring absolute safety.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20">
          <FadeIn className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-himalaya font-semibold">Our Purification Journey</h2>
          </FadeIn>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-glacier/30 hidden md:block" />
            <div className="space-y-12">
              {steps.map((step, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="flex gap-8 items-start">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="flex-shrink-0 relative z-10 w-16 h-16 rounded-2xl bg-ice flex items-center justify-center text-glacier-dark"
                    >
                      {step.icon}
                    </motion.div>
                    <div className="pt-2">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs text-stone/50 font-mono">0{i + 1}</span>
                        <h3 className="font-serif text-xl text-himalaya">{step.title}</h3>
                      </div>
                      <p className="text-stone leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-mist">
        <div className="max-w-5xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20">
          <FadeIn className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-himalaya font-semibold mb-4">Natural Mineral Profile</h2>
            <p className="text-stone max-w-lg mx-auto">Every drop of HimDhara water carries a balanced blend of essential minerals, naturally acquired during its journey through Himalayan rock.</p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {minerals.map((mineral, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <motion.div whileHover={{ y: -3 }} className="bg-white p-6 rounded-2xl">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-serif text-himalaya">{mineral.name}</h4>
                    <span className="font-serif text-lg text-glacier-dark">{mineral.value}</span>
                  </div>
                  <p className="text-sm text-stone">{mineral.benefit}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20 text-center">
          <FadeIn>
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-ice text-glacier-dark mb-6">
              <Shield className="w-8 h-8" />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-himalaya font-semibold mb-6">Certifications & Standards</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
              {["BIS IS:14543", "FSSAI", "ISO 22000", "NABL Lab Tested"].map((cert, i) => (
                <motion.div key={i} whileHover={{ y: -3 }} className="p-4 bg-mist rounded-xl">
                  <p className="text-sm font-medium text-himalaya">{cert}</p>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
