"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/fade-in";
import { Leaf, Recycle, TreePine, Droplets, Globe, Target } from "lucide-react";
import Link from "next/link";

const initiatives = [
  {
    icon: <Recycle className="w-8 h-8" />,
    title: "100% Recyclable PET",
    desc: "All our PET bottles are made from food-grade recyclable plastic. We partner with certified recycling facilities to ensure every bottle finds new life.",
  },
  {
    icon: <Leaf className="w-8 h-8" />,
    title: "Reusable Glass Program",
    desc: "Our premium glass bottles are designed for collection and reuse. Hotels and restaurants can return bottles for sanitization and refill.",
  },
  {
    icon: <TreePine className="w-8 h-8" />,
    title: "Responsible Extraction",
    desc: "We extract only a fraction of the spring's natural yield, ensuring the ecosystem remains undisturbed and the aquifer replenishes naturally.",
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: "Carbon Neutral by 2027",
    desc: "Our roadmap includes transitioning to solar-powered facilities, electric fleet vehicles, and carbon offset partnerships.",
  },
  {
    icon: <Droplets className="w-8 h-8" />,
    title: "Zero Water Waste",
    desc: "Our production process is designed to minimize water waste. Rejected water is treated and returned to local irrigation systems.",
  },
  {
    icon: <Target className="w-8 h-8" />,
    title: "Community Impact",
    desc: "A portion of every bottle sold funds clean water access projects in underserved Himalayan communities.",
  },
];

const timeline = [
  { year: "2025", milestone: "Launch with recyclable PET and reusable glass program" },
  { year: "2026", milestone: "Solar-powered bottling facility operational" },
  { year: "2027", milestone: "Carbon neutral operations achieved" },
  { year: "2028", milestone: "100% recycled PET (rPET) transition" },
];

export default function SustainabilityPage() {
  return (
    <div>
      <section className="relative pt-48 md:pt-60 pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #1a3a5c 0%, #2d5a7b 50%, #4a8baa 100%)" }} />
        <div className="hero-gradient absolute inset-0" />
        <div className="relative z-10 max-w-4xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20 text-center pt-20 pb-10">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-xs uppercase tracking-[0.3em] text-glacier/60 mb-4">Sustainability</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="font-serif text-3xl md:text-5xl text-white font-semibold mb-6">Protecting what gives us life</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="text-white/60 text-lg max-w-xl mx-auto">
            Our commitment to the Himalayas goes beyond bottling water. It&apos;s about preserving the source for generations.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {initiatives.map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -5 }} className="p-8 rounded-2xl bg-mist hover:bg-ice transition-colors duration-300">
                  <div className="w-14 h-14 rounded-2xl bg-ice flex items-center justify-center text-glacier-dark mb-6">
                    {item.icon}
                  </div>
                  <h3 className="font-serif text-xl text-himalaya mb-3">{item.title}</h3>
                  <p className="text-sm text-stone leading-relaxed">{item.desc}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-mist">
        <div className="max-w-3xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20">
          <FadeIn className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-himalaya font-semibold">Our Sustainability Roadmap</h2>
          </FadeIn>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-glacier/30" />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <FadeIn key={i} delay={i * 0.15}>
                  <div className="flex gap-8 items-start">
                    <div className="flex-shrink-0 relative z-10 w-12 h-12 rounded-full bg-white border-2 border-glacier flex items-center justify-center">
                      <span className="text-xs font-mono text-himalaya font-medium">{item.year}</span>
                    </div>
                    <div className="pt-2">
                      <p className="text-himalaya">{item.milestone}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-himalaya text-white text-center">
        <div className="max-w-3xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20">
          <FadeIn>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-6">Join our mission</h2>
            <p className="text-white/60 mb-10">Partner with HimDhara to serve premium water while supporting Himalayan conservation.</p>
            <Link href="/contact" className="px-8 py-3.5 bg-white text-himalaya text-sm uppercase tracking-[0.15em] font-medium rounded-full hover:bg-glacier transition-colors duration-300">
              Get in Touch
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
