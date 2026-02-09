"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/fade-in";
import { Building2, Coffee, Briefcase, PartyPopper, ChevronRight } from "lucide-react";
import Link from "next/link";

const segments = [
  {
    icon: <Building2 className="w-8 h-8" />,
    title: "Hotels & Resorts",
    desc: "Elevate your guest experience with premium Himalayan water. Custom-branded bottles available for luxury properties.",
    features: ["Custom labeling", "Flexible MOQ", "Dedicated account manager", "Room & restaurant supply"],
  },
  {
    icon: <Coffee className="w-8 h-8" />,
    title: "Cafes & Restaurants",
    desc: "Our slim Élégance bottle is designed for the dining table — elegant, refined, and conversation-starting.",
    features: ["Table-ready bottles", "Chiller displays", "Menu integration support", "Reusable glass option"],
  },
  {
    icon: <Briefcase className="w-8 h-8" />,
    title: "Corporate Offices",
    desc: "Premium hydration for meeting rooms, executive suites, and employee wellness programs.",
    features: ["Bulk pricing", "Regular delivery schedule", "Branded options", "Sustainability reporting"],
  },
  {
    icon: <PartyPopper className="w-8 h-8" />,
    title: "Events & Weddings",
    desc: "Make a statement at your event with our ultra-premium glass bottles, perfect for luxury occasions.",
    features: ["Custom event labels", "Glass bottle service", "On-site delivery", "Minimum 48hr notice"],
  },
];

export default function BusinessPage() {
  return (
    <div>
      <section className="relative pt-48 md:pt-60 pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #1a3a5c 0%, #2d5a7b 50%, #4a8baa 100%)" }} />
        <div className="hero-gradient absolute inset-0" />
        <div className="relative z-10 max-w-4xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20 text-center pt-20 pb-10">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-xs uppercase tracking-[0.3em] text-glacier/60 mb-4">For Business</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="font-serif text-3xl md:text-5xl text-white font-semibold mb-6">Partner with HimDhara</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="text-white/60 text-lg max-w-xl mx-auto">
            Premium Himalayan water solutions for hotels, restaurants, offices, and luxury events.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {segments.map((segment, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -5 }} className="p-10 rounded-3xl bg-mist hover:bg-ice transition-colors duration-300">
                  <div className="w-14 h-14 rounded-2xl bg-ice flex items-center justify-center text-glacier-dark mb-6">
                    {segment.icon}
                  </div>
                  <h3 className="font-serif text-2xl text-himalaya mb-3">{segment.title}</h3>
                  <p className="text-stone mb-6 leading-relaxed">{segment.desc}</p>
                  <div className="space-y-2">
                    {segment.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm text-himalaya/80">
                        <ChevronRight className="w-3 h-3 text-glacier-dark" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-mist">
        <div className="max-w-4xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20">
          <FadeIn className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-himalaya font-semibold mb-4">Why businesses choose HimDhara</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: "01", title: "Premium Positioning", desc: "Associate your brand with Himalayan luxury and natural purity." },
              { number: "02", title: "Reliable Supply", desc: "Consistent quality and on-time delivery across India." },
              { number: "03", title: "Sustainability Story", desc: "A partnership that aligns with ESG goals and conscious business." },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="text-center">
                  <span className="text-4xl font-serif text-glacier/30">{item.number}</span>
                  <h4 className="font-serif text-lg text-himalaya mt-3 mb-2">{item.title}</h4>
                  <p className="text-sm text-stone">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-himalaya text-white text-center">
        <div className="max-w-3xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20">
          <FadeIn>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-6">Ready to partner?</h2>
            <p className="text-white/60 mb-10">Tell us about your business and we&apos;ll create a custom hydration solution for you.</p>
            <Link href="/contact" className="px-8 py-3.5 bg-white text-himalaya text-sm uppercase tracking-[0.15em] font-medium rounded-full hover:bg-glacier transition-colors duration-300">
              Contact Us
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
