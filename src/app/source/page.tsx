"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FadeIn } from "@/components/fade-in";
import { Mountain, Droplets, Thermometer, MapPin } from "lucide-react";

function HeroMap() {
  return (
    <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden bg-ice">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #e8f4f8 0%, #c8e6f0 40%, #8bbdd4 70%, #4a8baa 100%)",
        }}
      />
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 800 450"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0"
      >
        <path d="M100 350 L200 200 L280 280 L350 150 L420 220 L500 100 L580 180 L650 80 L720 160 L800 50" stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none" />
        <path d="M100 380 L220 250 L300 310 L380 200 L450 260 L530 160 L600 220 L680 130 L750 200 L800 120 L800 450 L100 450Z" fill="rgba(255,255,255,0.1)" />

        <circle cx="480" cy="180" r="8" fill="#1a2332" opacity="0.8">
          <animate attributeName="r" values="8;10;8" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="480" cy="180" r="15" fill="none" stroke="#1a2332" strokeWidth="1" opacity="0.3">
          <animate attributeName="r" values="15;25;15" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite" />
        </circle>
        <text x="480" y="215" textAnchor="middle" fill="white" fontSize="12" fontFamily="serif" fontWeight="600">Uttarakhand</text>
        <text x="480" y="230" textAnchor="middle" fill="white" fontSize="8" opacity="0.7">HimDhara Spring Source</text>

        <text x="250" y="320" textAnchor="middle" fill="white" fontSize="10" opacity="0.4">HIMACHAL PRADESH</text>
        <text x="650" y="350" textAnchor="middle" fill="white" fontSize="10" opacity="0.4">NEPAL</text>
      </svg>
    </div>
  );
}

export default function SourcePage() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const facts = [
    { icon: <Mountain className="w-6 h-6" />, label: "Altitude", value: "3,200m+", desc: "Above sea level" },
    { icon: <Thermometer className="w-6 h-6" />, label: "Temperature", value: "4°C", desc: "At the source" },
    { icon: <Droplets className="w-6 h-6" />, label: "TDS", value: "120 ppm", desc: "Naturally balanced" },
    { icon: <MapPin className="w-6 h-6" />, label: "Location", value: "Uttarakhand", desc: "Garhwal Himalayas" },
  ];

  return (
    <div ref={ref}>
      <section className="relative pt-48 md:pt-60 pb-20 overflow-hidden">
        <motion.div style={{ y: bgY }} className="absolute inset-0">
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #1a3a5c 0%, #2d5a7b 50%, #4a8baa 100%)" }} />
          <div className="absolute inset-0 opacity-20">
            <svg width="100%" height="100%" viewBox="0 0 1440 600" preserveAspectRatio="none">
              <path d="M0 400 L200 250 L400 350 L600 150 L800 280 L1000 100 L1200 250 L1440 50 L1440 600 L0 600Z" fill="rgba(255,255,255,0.08)" />
            </svg>
          </div>
        </motion.div>
        <div className="hero-gradient absolute inset-0" />
        <div className="relative z-10 max-w-4xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20 text-center pt-20 pb-20">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-xs uppercase tracking-[0.3em] text-glacier/60 mb-4">Our Source</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="font-serif text-3xl md:text-5xl text-white font-semibold mb-6">Where purity begins</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="text-white/60 text-lg max-w-xl mx-auto">
            Deep in the Garhwal Himalayas, at an altitude of over 3,200 meters, our water begins its ancient journey.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20">
          <FadeIn>
            <HeroMap />
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-mist">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {facts.map((fact, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="text-center p-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-ice text-glacier-dark mb-4">
                    {fact.icon}
                  </div>
                  <p className="text-xs uppercase tracking-[0.2em] text-stone mb-2">{fact.label}</p>
                  <p className="font-serif text-3xl text-himalaya mb-1">{fact.value}</p>
                  <p className="text-sm text-stone">{fact.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20">
          <FadeIn className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-himalaya font-semibold mb-6">
              Why Himalayan water is different
            </h2>
          </FadeIn>
          <div className="space-y-12">
            {[
              { title: "Ancient Filtration", text: "Over millions of years, glacial water percolates through layers of Himalayan rock, naturally filtering and enriching itself with essential minerals like calcium, magnesium, and potassium." },
              { title: "Pristine Environment", text: "Our source is located far from industrial zones, urban pollution, and agricultural runoff. The water is collected from protected springs in dense forest regions of Uttarakhand." },
              { title: "Consistent Quality", text: "Unlike surface water sources that fluctuate with seasons, our deep spring source provides water of consistent mineral composition and purity year-round." },
              { title: "Living Water", text: "HimDhara water carries the natural energy of the Himalayas — a balanced pH, optimal mineral content, and a crisp, clean taste that cannot be replicated artificially." },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-ice flex items-center justify-center text-glacier-dark font-serif text-sm">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-himalaya mb-2">{item.title}</h3>
                    <p className="text-stone leading-relaxed">{item.text}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
