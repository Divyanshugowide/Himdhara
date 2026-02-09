"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { FadeIn } from "@/components/fade-in";
import {
  Droplets,
  Shield,
  Leaf,
  FlaskConical,
  Mountain,
  Sparkles,
  ArrowDown,
} from "lucide-react";
import MountainScene from "@/components/mountain-scene";

function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden bg-himalaya">
      <div className="absolute inset-0 z-0">
        <Image
          src="/himdhara-bg-new.png"
          alt="Himalayan Spring Background"
          fill
          priority
          quality={85}
          className="object-cover opacity-70"
        />
      </div>

      <div className="absolute inset-0 opacity-20 mix-blend-soft-light">
        <MountainScene />
      </div>

      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 pointer-events-none z-10"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-himalaya/60 via-transparent to-himalaya/80" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-himalaya to-transparent" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="mb-8"
        >
          <div className="relative mx-auto">
            <svg width="120" height="320" viewBox="0 0 120 320" className="drop-shadow-2xl">
              <defs>
                <linearGradient id="hero-bottle-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.8)" />
                  <stop offset="40%" stopColor="rgba(200,230,240,0.6)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.7)" />
                </linearGradient>
                <linearGradient id="hero-water" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8bbdd4" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#c8e6f0" stopOpacity="0.7" />
                </linearGradient>
              </defs>
              <rect x="45" y="8" width="30" height="24" rx="6" fill="#1a2332" />
              <rect x="47" y="32" width="26" height="40" rx="4" fill="rgba(255,255,255,0.8)" stroke="rgba(139,189,212,0.5)" strokeWidth="1" />
              <path
                d="M47 72 Q35 95 25 115 L25 285 Q25 305 45 305 L75 305 Q95 305 95 285 L95 115 Q85 95 73 72 Z"
                fill="url(#hero-bottle-grad)"
                stroke="rgba(139,189,212,0.4)"
                strokeWidth="1.5"
              />
              <rect x="30" y="170" width="60" height="65" rx="6" fill="rgba(200,230,240,0.4)" />
              <text x="60" y="195" textAnchor="middle" fill="white" fontSize="11" fontFamily="serif" fontWeight="700" letterSpacing="1">HimDhara</text>
              <text x="60" y="210" textAnchor="middle" fill="white" fontSize="5.5" fontFamily="sans-serif" letterSpacing="1" opacity="0.8">HIMALAYAN</text>
              <text x="60" y="220" textAnchor="middle" fill="white" fontSize="5.5" fontFamily="sans-serif" letterSpacing="1" opacity="0.8">NATURAL SPRING</text>
              <rect x="25" y="115" width="70" height="190" rx="0" fill="url(#hero-bottle-grad)" opacity="0.3" />
              <circle cx="42" cy="140" r="2.5" fill="rgba(255,255,255,0.5)">
                <animate attributeName="cy" values="140;130;140" dur="3s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.5;0.2;0.5" dur="3s" repeatCount="indefinite" />
              </circle>
              <circle cx="72" cy="250" r="2" fill="rgba(255,255,255,0.4)">
                <animate attributeName="cy" values="250;240;250" dur="2.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.4;0.1;0.4" dur="2.5s" repeatCount="indefinite" />
              </circle>
              <circle cx="55" cy="270" r="3" fill="rgba(255,255,255,0.3)">
                <animate attributeName="cy" values="270;258;270" dur="4s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.3;0.1;0.3" dur="4s" repeatCount="indefinite" />
              </circle>
            </svg>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-3 bg-white/10 rounded-full blur-sm" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-8xl text-white font-semibold tracking-wide leading-[1.3] max-w-5xl px-6 mb-8"
        >
          Pure Himalayan Spring Water
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.0 }}
          className="text-glacier text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light italic tracking-wider leading-relaxed max-w-4xl px-6 mb-6"
        >
          Saved by Himalaya, preserved by us
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-10 text-white/95 text-lg sm:text-xl md:text-2xl max-w-4xl tracking-wide px-6 font-light leading-loose"
        >
          HimDhara is born in the untouched springs of the Uttarakhand Himalayas, where water begins its journey deep within ancient mountains. Filtered naturally through layers of rock, soil, and alpine forests, every drop emerges clear, balanced, and alive.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-16 flex flex-col sm:flex-row items-center gap-6"
        >
          <Link
            href="#bottles"
            className="px-12 py-5 bg-white/95 backdrop-blur-sm text-himalaya text-base uppercase tracking-[0.25em] font-semibold rounded-full hover:bg-glacier hover:scale-105 transition-all duration-300 shadow-xl shadow-black/20"
          >
            Explore Collection
          </Link>
          <Link
            href="#vision"
            className="px-12 py-5 border-2 border-white/40 backdrop-blur-sm text-white text-base uppercase tracking-[0.25em] font-medium rounded-full hover:bg-white/10 hover:border-white/60 transition-all duration-300"
          >
            Our Vision
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="w-5 h-5 text-white/50" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section >
  );
}

function BottleShowcaseSection() {
  return (
    <section id="bottles" className="py-32 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-stone mb-6">
            For the Body. For Everyday Life.
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-himalaya font-semibold mb-8 leading-tight tracking-wide">
            Pure hydration, every day
          </h2>
          <p className="text-stone/70 max-w-3xl mx-auto text-lg sm:text-xl leading-loose tracking-wide px-4">
            Ideal for daily hydration, long working hours, travel and recovery — for people who value purity over claims.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/himdhara-bottles-new.png"
              alt="HimDhara Premium Himalayan Water Bottles Collection"
              width={1200}
              height={600}
              quality={90}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mt-16">
          {[
            {
              name: "Daily Essentials",
              size: "500ml / 1L PET",
              desc: "Perfect for your active lifestyle — work, gym, and daily hydration.",
              tag: "Everyday",
              icon: <Droplets className="w-6 h-6" />
            },
            {
              name: "Travel Pack",
              size: "330ml x 12",
              desc: "Portable purity for commutes, travel, and on-the-go refreshment.",
              tag: "On-the-Go",
              icon: <Mountain className="w-6 h-6" />
            },
            {
              name: "Glass Reserve",
              size: "750ml Glass",
              desc: "Preserved in glass to maintain its original character and taste.",
              tag: "Premium",
              icon: <Sparkles className="w-6 h-6" />
            },
          ].map((bottle, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                className="text-center p-10 rounded-3xl bg-gradient-to-br from-mist to-ice hover:shadow-2xl hover:shadow-himalaya/10 transition-all duration-500 border border-transparent hover:border-glacier/20 h-full flex flex-col"
              >
                <div className="mb-6 mx-auto w-16 h-16 rounded-full bg-glacier/10 flex items-center justify-center text-glacier">
                  {bottle.icon}
                </div>
                <span className="text-xs uppercase tracking-[0.25em] text-stone/60 bg-white px-5 py-2.5 rounded-full inline-block mb-6">
                  {bottle.tag}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl text-himalaya mb-4 font-semibold leading-tight tracking-wide">{bottle.name}</h3>
                <p className="text-sm text-stone/60 mb-6 uppercase tracking-widest">{bottle.size}</p>
                <p className="text-base text-stone leading-loose font-light flex-grow tracking-wide">{bottle.desc}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section id="vision" className="relative py-32 overflow-hidden bg-himalaya scroll-mt-20">
      <div className="absolute inset-0 opacity-25">
        <Image
          src="/himdhara-bg-new.png"
          alt="Himalayan Mountain Background"
          fill
          quality={75}
          className="object-cover"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-glacier/60 mb-6">
            Our Vision
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white font-semibold leading-tight mb-8 tracking-wide">
            Purity Protected, Not Manufactured
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-white/85 leading-loose text-xl font-light tracking-wide">
          <FadeIn delay={0.1}>
            <p>
              Unlike processed or treated water, HimDhara flows from authentic Himalayan springs, enriched over time by the surrounding ecosystem — carrying the subtle essence of native Himalayan herbs, minerals, and mountain terrain that have sustained life here for centuries.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p>
              We believe true purity cannot be manufactured. It must be protected. HimDhara is sourced with respect for the Himalayas — drawn responsibly, bottled at the source, and preserved in its natural state to retain its original character, taste, and balance.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.3} className="mt-20 text-center">
          <p className="font-serif text-3xl italic text-glacier max-w-3xl mx-auto leading-relaxed tracking-wide">
            "This is water shaped by altitude, time, and nature, not machines."
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

function WhySection() {
  const highlights = [
    "Authentic spring source from Uttarakhand Himalayas",
    "Naturally filtered through mountain rock strata",
    "Balanced mineral profile shaped by nature",
    "Subtle influence of Himalayan alpine herbs and soil",
    "No artificial enhancement. No aggressive processing.",
    "Every sip reflects where it comes from."
  ];

  return (
    <section id="about" className="py-32 bg-mist scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 font-light">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <p className="text-sm uppercase tracking-[0.3em] text-stone mb-6">
              About Us
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-himalaya font-semibold mb-10 leading-tight tracking-wide">
              The HimDhara Story
            </h2>
            <div className="space-y-8 text-stone/80 leading-loose text-xl tracking-wide">
              <p>
                HimDhara originates in the high-altitude springs of the Uttarakhand Himalayas, where water emerges naturally after a slow journey through ancient mountain layers. Long before it reaches the bottle, it is filtered by the Himalayas themselves — through rock, soil, and alpine ecosystems that have remained undisturbed for generations.
              </p>
              <p>
                The surrounding Himalayan environment, rich in native herbs and vegetation, subtly influences the character of the water. This natural interaction gives HimDhara its lightness, balance, and quiet depth — without intervention, enhancement, or excess processing.
              </p>
              <p className="font-medium text-himalaya italic">
                "HimDhara is for those who value origin over claims, substance over noise, and authenticity over excess. It reflects the calm strength of the mountains it comes from."
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} direction="left">
            <div className="bg-white p-10 rounded-3xl shadow-xl shadow-himalaya/5 border border-mist">
              <h3 className="text-sm uppercase tracking-[0.15em] text-himalaya/40 mb-8 text-center font-medium">Why HimDhara Is Different</h3>
              <div className="space-y-4">
                {highlights.map((text, i) => (
                  <div key={i} className="flex items-start gap-4 p-3 rounded-xl hover:bg-mist transition-colors">
                    <div className="mt-1 w-5 h-5 rounded-full bg-glacier/20 flex items-center justify-center text-glacier">
                      <Sparkles className="w-3 h-3" />
                    </div>
                    <span className="text-stone text-sm sm:text-base">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function PhilosophySection() {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl text-himalaya font-semibold leading-tight mb-4 tracking-wide">Our Promise</h2>
          <p className="text-stone mt-6 uppercase tracking-[0.3em] text-sm">Earnt by staying true to the source</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 font-light">
          {[
            { title: "Truthful Sourcing", desc: "What reaches you is exactly what the Himalayas offer — nothing more, nothing less." },
            { title: "Minimal Intervention", desc: "No artificial enhancement. No aggressive processing. Staying true to the source." },
            { title: "Consistent Quality", desc: "Water that feels lighter, cleaner, and more satisfying because it remains close to its origin." },
            { title: "Respect for Nature", desc: "Sourced responsibly from authentic Himalayan springs, preserving the natural state." }
          ].map((item, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="text-center border-t-2 border-mist pt-10 h-full">
                <h4 className="font-serif text-2xl text-himalaya mb-4 leading-snug tracking-wide">{item.title}</h4>
                <p className="text-base text-stone leading-loose tracking-wide">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-32 bg-himalaya text-white text-center">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <p className="text-sm uppercase tracking-[0.3em] text-glacier/60 mb-6">
            For the Body. For Everyday Life.
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold mb-8 leading-tight text-white tracking-wide">
            Ideal for people who value purity over claims
          </h2>
          <p className="text-white/70 text-xl sm:text-2xl mb-12 max-w-2xl mx-auto px-4 font-light leading-loose tracking-wide">
            HimDhara is not positioned as medicine. It is positioned as better water — water that feels lighter, cleaner, and more satisfying because it remains close to its natural origin.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/products"
              className="px-8 py-3.5 bg-white text-himalaya text-sm uppercase tracking-[0.15em] font-medium rounded-full hover:bg-glacier transition-colors duration-300"
            >
              Examine Our Purity
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function UseCasesSection() {
  const useCases = [
    {
      title: "Daily Hydration",
      icon: <Droplets className="w-8 h-8" />,
      description: "Start your day right. HimDhara supports your body's natural hydration needs throughout the day.",
      scenarios: ["Morning routine", "Office desk companion", "Post-meal refreshment"]
    },
    {
      title: "Active Lifestyle",
      icon: <Mountain className="w-8 h-8" />,
      description: "Whether you're at the gym or on a hike, HimDhara provides clean, balanced hydration for your active life.",
      scenarios: ["Pre/post workout", "Outdoor activities", "Sports recovery"]
    },
    {
      title: "Long Work Hours",
      icon: <FlaskConical className="w-8 h-8" />,
      description: "Stay focused and energized. Pure water helps maintain concentration during demanding workdays.",
      scenarios: ["Desk hydration", "Virtual meetings", "Late-night projects"]
    },
    {
      title: "Travel & Commute",
      icon: <Shield className="w-8 h-8" />,
      description: "Portable purity wherever you go. Trusted hydration for flights, road trips, and daily commutes.",
      scenarios: ["Airport travel", "Road trips", "Daily commute"]
    }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeIn className="text-center mb-20">
          <p className="text-sm uppercase tracking-[0.3em] text-stone mb-6">
            Real Life. Real Hydration.
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-himalaya font-semibold mb-8 leading-tight tracking-wide">
            When you need HimDhara
          </h2>
          <p className="text-stone/70 max-w-3xl mx-auto text-lg sm:text-xl leading-loose tracking-wide px-4">
            From morning routines to late-night work sessions, HimDhara fits seamlessly into your everyday life.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {useCases.map((useCase, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-10 rounded-3xl bg-gradient-to-br from-mist via-ice to-mist border border-glacier/10 hover:border-glacier/30 transition-all duration-500 h-full"
              >
                <div className="flex items-start gap-8">
                  <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-glacier/20 flex items-center justify-center text-glacier">
                    {useCase.icon}
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-serif text-3xl text-himalaya mb-4 font-semibold leading-tight tracking-wide">{useCase.title}</h3>
                    <p className="text-stone/80 mb-6 leading-loose text-lg tracking-wide">{useCase.description}</p>
                    <div className="flex flex-wrap gap-3">
                      {useCase.scenarios.map((scenario, j) => (
                        <span
                          key={j}
                          className="text-sm px-4 py-2 bg-white rounded-full text-stone/60 border border-mist tracking-wide"
                        >
                          {scenario}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.4} className="mt-20 text-center">
          <div className="inline-block p-10 rounded-3xl bg-himalaya/5 border border-himalaya/10">
            <p className="font-serif text-2xl text-himalaya italic max-w-4xl leading-loose tracking-wide">
              "HimDhara is not medicine. It's better water — water that feels lighter, cleaner, and more satisfying because it stays true to its Himalayan origin."
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhySection />
      <BottleShowcaseSection />
      <UseCasesSection />
      <StorySection />
      <PhilosophySection />
      <CTASection />
    </>
  );
}
