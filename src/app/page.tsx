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
    <section ref={ref} className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-himalaya">
      <div className="absolute inset-0 z-0">
        <Image
          src="/himdhara-bg-new.png"
          alt="Himalayan Spring Background"
          fill
          priority
          quality={100}
          className="object-cover opacity-50"
        />
      </div>

      <div className="absolute inset-0 opacity-10 mix-blend-screen z-10 pointer-events-none">
        <MountainScene />
      </div>

      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 pointer-events-none z-0"
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-himalaya/80 via-transparent to-himalaya" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-30 max-w-screen-2xl mx-auto px-8 sm:px-16 md:px-24 lg:px-32 flex flex-col items-center justify-center text-center py-24 sm:py-32 md:py-40"
      >
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-white font-semibold tracking-tight leading-tight mb-8"
        >
          Pure Himalayan
          <br />
          <span className="text-glacier italic font-light">Spring Water</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="text-white/90 text-lg sm:text-xl md:text-2xl max-w-2xl font-light italic tracking-wide leading-relaxed mb-12"
        >
          "Saved by Himalaya, preserved by us"
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 w-full sm:w-auto px-4"
        >
          <Link
            href="#bottles"
            className="w-full sm:w-auto px-8 py-4 bg-white text-himalaya text-xs sm:text-sm uppercase tracking-[0.3em] font-bold rounded-lg hover:bg-glacier hover:scale-105 transition-all duration-300 shadow-2xl"
          >
            Explore Purity
          </Link>
          <Link
            href="#vision"
            className="w-full sm:w-auto px-8 py-4 border-2 border-white/50 text-white text-xs sm:text-sm uppercase tracking-[0.3em] font-bold rounded-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-md"
          >
            Our Philosophy
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-5 h-5 text-white/30" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function BottleShowcaseSection() {
  return (
    <section id="bottles" className="py-24 sm:py-32 md:py-48 lg:py-64 bg-white scroll-mt-20">
      <div className="max-w-screen-2xl mx-auto px-8 sm:px-16 md:px-24 lg:px-32">
        <FadeIn className="text-center mb-16 sm:mb-20 md:mb-24">
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.5em] text-stone/40 mb-4 sm:mb-6 font-bold">
            The Collection
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-himalaya font-semibold mb-6 sm:mb-8 leading-tight">
            Pure hydration, <span className="text-glacier-dark italic font-light">every day</span>
          </h2>
          <p className="text-stone/60 max-w-2xl mx-auto text-base sm:text-lg md:text-xl leading-relaxed font-light px-4">
            Ideal for daily hydration, long working hours, travel and recovery — for people who value purity over marketing claims.
          </p>
        </FadeIn>

        <FadeIn delay={0.2} className="mb-20 sm:mb-24 md:mb-32">
          <div className="relative max-w-2xl mx-auto px-4">
            <div className="bg-gradient-to-b from-mist/30 to-white rounded-[1.5rem] sm:rounded-[2rem] p-4 sm:p-8 flex justify-center items-center border border-mist shadow-sm">
              <Image
                src="/himdhara-bottles-new.jpeg"
                alt="HimDhara Bottled Water Collection"
                width={700}
                height={400}
                quality={90}
                className="w-full h-auto object-contain scale-100 drop-shadow-[0_15px_15px_rgba(0,0,0,0.05)] transition-transform duration-1000 hover:scale-105"
                priority
              />
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-24 items-stretch">
          {[
            {
              name: "Daily Elite",
              size: "500ml / 1L Recyclable",
              desc: "Perfect for your active office lifestyle — work, gym, and essential daily hydration.",
              tag: "Everyday Luxury",
              icon: <Droplets className="w-8 h-8 mx-auto" />
            },
            {
              name: "Travel Pack",
              size: "330ml Compact",
              desc: "Portable purity for long commutes, flights, and rapid on-the-go refreshment.",
              tag: "Adventure Ready",
              icon: <Mountain className="w-8 h-8 mx-auto" />
            },
            {
              name: "Signature Glass",
              size: "750ml Pure Glass",
              desc: "Preserved in premium glass to maintain its original mountain character and crisp taste.",
              tag: "Premium Reserve",
              icon: <Sparkles className="w-8 h-8 mx-auto" />
            },
          ].map((bottle, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="group text-center flex flex-col items-center h-full px-4 sm:px-6 md:px-10">
                <div className="mb-10 w-20 h-20 sm:w-24 sm:h-24 rounded-[1.5rem] sm:rounded-[2rem] bg-glacier/5 flex items-center justify-center text-glacier group-hover:bg-glacier group-hover:text-white transition-all duration-700 shadow-sm group-hover:shadow-xl shrink-0">
                  {bottle.icon}
                </div>
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.4em] text-stone/40 mb-6 font-bold">
                  {bottle.tag}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-himalaya mb-4 font-semibold">{bottle.name}</h3>
                <p className="text-[9px] sm:text-[10px] text-glacier-dark mb-6 sm:mb-8 uppercase tracking-[0.2em] font-black">{bottle.size}</p>
                <p className="text-stone/70 leading-relaxed font-light text-base sm:text-lg">{bottle.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhySection() {
  const highlights = [
    "Authentic spring source from Uttarakhand Himalayas",
    "Naturally filtered through mountain rock strata",
    "Balanced mineral profile shaped by nature",
    "Subtle influence of Himalayan alpine herbs",
    "No artificial enhancement. No aggressive processing.",
    "Every sip reflects its untainted origin."
  ];

  return (
    <section id="about" className="py-24 sm:py-32 md:py-48 bg-mist/20 scroll-mt-20 overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-8 sm:px-16 md:px-24 lg:px-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 sm:gap-24 items-center">
          <FadeIn className="text-center lg:text-left">
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.5em] text-stone/40 mb-6 sm:mb-8 font-bold">
              The Heritage
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-himalaya font-semibold mb-6 sm:mb-8 leading-tight">
              The HimDhara Story
            </h2>
            <div className="space-y-6 sm:space-y-8 text-stone/80 leading-relaxed text-base sm:text-lg md:text-xl font-light max-w-xl mx-auto lg:mx-0 px-4 sm:px-0">
              <p>
                HimDhara originates in high-altitude springs where water emerges naturally after a slow, decades-long journey through the Himalayas. It is filtered by nature itself — through ancient rock and alpine soil.
              </p>
              <p>
                The surrounding environment, rich in native herbs, subtly influences the water's character, giving it a unique lightness and depth.
              </p>
              <div className="pt-6 sm:pt-8 border-l-4 border-glacier pl-6 sm:pl-8 italic text-himalaya text-lg sm:text-xl md:text-2xl leading-relaxed font-serif">
                "HimDhara is for those who value origin over claims, substance over noise, and authenticity over excess."
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} direction="left">
            <div className="bg-white p-6 sm:p-10 md:p-16 lg:p-20 rounded-[2rem] sm:rounded-[3rem] shadow-2xl border border-white/50 relative overflow-hidden mx-4 sm:mx-0">
              <div className="absolute top-0 right-0 p-8 sm:p-12 opacity-10 pointer-events-none">
                <Mountain className="w-20 h-20 sm:w-28 sm:h-28" />
              </div>
              <h3 className="text-[10px] sm:text-sm uppercase tracking-[0.4em] text-himalaya/30 mb-8 sm:mb-12 text-center font-black">Why We Are Different</h3>
              <div className="space-y-5 sm:space-y-8">
                {highlights.map((text, i) => (
                  <div key={i} className="flex items-start gap-4 sm:gap-6 group text-left">
                    <div className="mt-1 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-glacier/5 flex items-center justify-center text-glacier shrink-0 group-hover:bg-glacier group-hover:text-white transition-all duration-500 shadow-sm">
                      <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
                    </div>
                    <span className="text-stone/80 text-sm sm:text-base md:text-lg leading-snug group-hover:text-himalaya transition-colors duration-300">{text}</span>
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

function UseCasesSection() {
  const useCases = [
    {
      title: "Daily Focus",
      icon: <Droplets className="w-12 h-12" />,
      description: "HimDhara supports your body's natural state throughout demanding days at the office or home.",
      scenarios: ["Morning routine", "Deep work", "Post-meal"]
    },
    {
      title: "Active Life",
      icon: <Mountain className="w-12 h-12" />,
      description: "Clean, balanced hydration for the gym, hiking trail, or any mountain-inspired adventure.",
      scenarios: ["Peak performance", "Outdoor activities", "Recovery"]
    },
    {
      title: "Executive Work",
      icon: <FlaskConical className="w-12 h-12" />,
      description: "Maintain peak mental clarity during long sessions. Better water for better concentration.",
      scenarios: ["Strategy meetings", "Late projects", "Presentation prep"]
    },
    {
      title: "Travel Purity",
      icon: <Shield className="w-12 h-12" />,
      description: "Portable mountain freshness for flights and road trips. Never compromise on your hydration source.",
      scenarios: ["Airport travel", "Daily commute", "Road trips"]
    }
  ];

  return (
    <section className="py-24 sm:py-32 md:py-48 lg:py-64 bg-white overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-8 sm:px-16 md:px-24 lg:px-32">
        <FadeIn className="text-center mb-16 sm:mb-24 md:mb-32">
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.5em] text-stone/40 mb-6 sm:mb-8 font-bold">
            Real Life Hydration
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-himalaya font-semibold mb-6 sm:mb-10 leading-tight">
            When you need <span className="text-glacier italic font-light">Purity</span>
          </h2>
          <p className="text-stone/50 max-w-2xl mx-auto text-base sm:text-lg md:text-xl leading-relaxed font-light">
            From the quiet focus of the office to the raw energy of the mountains, HimDhara fits your life.
          </p>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 md:gap-16 items-stretch">
          {useCases.map((useCase, i) => (
            <FadeIn key={i} delay={i * 0.1} className="flex px-4 sm:px-0">
              <div className="group p-8 sm:p-12 md:p-14 rounded-[2rem] sm:rounded-[2.5rem] bg-mist/10 border border-transparent hover:border-glacier/10 hover:bg-white hover:shadow-2xl transition-all duration-1000 w-full flex flex-col items-center justify-center text-center">
                <div className="flex-shrink-0 w-16 h-16 sm:w-20 rounded-2xl bg-white shadow-xl flex items-center justify-center text-glacier transition-all duration-700 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-glacier group-hover:text-white shrink-0 mb-8 sm:mb-10">
                  {useCase.icon}
                </div>
                <div className="max-w-md">
                  <h3 className="font-serif text-2xl sm:text-3xl text-himalaya mb-3 font-semibold">{useCase.title}</h3>
                  <p className="text-stone/70 mb-6 leading-relaxed text-sm sm:text-base md:text-lg font-light">{useCase.description}</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {useCase.scenarios.map((scenario, j) => (
                      <span key={j} className="text-[9px] sm:text-[10px] px-3 sm:px-4 py-1 sm:py-1.5 bg-white/80 rounded-full text-stone/40 border border-mist uppercase tracking-[0.2em] font-black group-hover:border-glacier/20 transition-colors">
                        {scenario}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section id="vision" className="relative py-32 sm:py-48 md:py-64 overflow-hidden bg-himalaya scroll-mt-20">
      <div className="absolute inset-0 opacity-40 z-0 scale-105">
        <Image
          src="/himdhara-bg-new.png"
          alt="Ancient Mountains"
          fill
          quality={100}
          className="object-cover"
        />
      </div>

      <div className="relative z-10 max-w-screen-2xl mx-auto px-8 sm:px-16 md:px-24 lg:px-32 text-center">
        <FadeIn className="mb-12 sm:mb-16 md:mb-20">
          <p className="text-[10px] sm:text-sm uppercase tracking-[0.7em] text-glacier/50 mb-6 sm:mb-8 font-black">
            The Philosophy
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white font-semibold leading-tight mb-8 sm:mb-12 tracking-tight">
            Protected, <br className="hidden sm:block" />
            <span className="text-glacier italic font-light">Not Manufactured</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-16 text-white/90 leading-relaxed text-base sm:text-lg md:text-xl font-light max-w-4xl mx-auto">
          <FadeIn delay={0.1}>
            <p className="md:text-right">
              Unlike processed water, HimDhara flows from springs enriched by nature — carrying the subtle essence of Himalayan minerals that have sustained life for centuries.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="md:text-left">
              We believe true purity cannot be manufactured. It must be protected. HimDhara is sourced with absolute respect — bottled at source to retain its mountain character.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.3} className="mt-20 sm:mt-32 md:mt-48">
          <p className="font-serif text-2xl sm:text-3xl md:text-4xl italic text-glacier max-w-4xl mx-auto leading-tight tracking-tight px-4">
            "Water shaped by altitude, time, and nature — not machines."
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

function PhilosophySection() {
  return (
    <section className="py-24 sm:py-32 md:py-48 lg:py-64 bg-white">
      <div className="max-w-screen-2xl mx-auto px-8 sm:px-16 md:px-24 lg:px-32">
        <div className="text-center mb-24 sm:mb-32">
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-himalaya font-semibold leading-tight mb-6 sm:mb-8">Our Promise</h2>
          <p className="text-stone/40 uppercase tracking-[0.4em] sm:tracking-[0.5em] text-[10px] sm:text-xs font-black italic">Earnt by staying true to the source</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16 md:gap-20 font-light">
          {[
            { title: "Sourcing", desc: "No artificial additions. No aggressive treatments. Just what the Himalayas give." },
            { title: "Minimal", desc: "Minimal intervention. Every drop reflects the authentic taste of the mountains." },
            { title: "Vibrant", desc: "Water that feels alive, cleaner, and more satisfying because it is bottled at source." },
            { title: "Generational", desc: "Sourced responsibly to ensure the springs and the people thrive for generation." }
          ].map((item, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="group text-center border-t border-glacier/20 pt-10 h-full hover:border-glacier transition-all duration-1000 px-4">
                <h4 className="font-serif text-2xl sm:text-3xl text-himalaya mb-4 font-semibold tracking-wide transition-colors">{item.title}</h4>
                <p className="text-base text-stone/60 leading-relaxed transition-colors">{item.desc}</p>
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
    <section className="py-24 sm:py-32 md:py-48 lg:py-64 bg-himalaya text-white text-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-15 mix-blend-overlay pointer-events-none scale-150">
        <MountainScene />
      </div>
      <div className="max-w-screen-2xl mx-auto px-8 sm:px-16 md:px-24 lg:px-32 relative z-10">
        <FadeIn>
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.8em] text-glacier/40 mb-8 sm:mb-12 font-black">
            Purity Awaits
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold mb-10 sm:mb-16 leading-[1.2] tracking-tight">
            Pure <span className="text-glacier italic font-light">Hydration</span> <br /> for Professional Life
          </h2>
          <p className="text-white/60 text-lg sm:text-xl md:text-2xl mb-16 sm:mb-24 font-light leading-relaxed max-w-3xl mx-auto">
            HimDhara is not medicine. It is a premium hydration experience — water that feels lighter and cleaner because it belongs to the mountains.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 sm:px-16 py-5 sm:py-6 bg-white text-himalaya text-xs sm:text-sm uppercase tracking-[0.4em] font-bold rounded-lg hover:bg-glacier hover:scale-105 transition-all duration-700 shadow-3xl"
          >
            Start Your Journey
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="bg-white">
      <HeroSection />
      <WhySection />
      <BottleShowcaseSection />
      <UseCasesSection />
      <StorySection />
      <PhilosophySection />
      <CTASection />
    </main>
  );
}
