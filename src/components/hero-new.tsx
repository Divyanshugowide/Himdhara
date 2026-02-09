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
                className="relative z-20 min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-10 lg:px-12 py-20 sm:py-24"
            >
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white font-semibold tracking-wide leading-[1.2] max-w-6xl mb-6 sm:mb-8 md:mb-10"
                >
                    Pure Himalayan Spring Water
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="text-glacier text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-light italic tracking-wider leading-relaxed max-w-5xl mb-6 sm:mb-8 md:mb-10"
                >
                    Saved by Himalaya, preserved by us
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1.1 }}
                    className="text-white/95 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl max-w-4xl tracking-wide font-light leading-loose mb-10 sm:mb-12 md:mb-14"
                >
                    HimDhara is born in the untouched springs of the Uttarakhand Himalayas, where water begins its journey deep within ancient mountains. Filtered naturally through layers of rock, soil, and alpine forests, every drop emerges clear, balanced, and alive.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1.4 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full max-w-2xl px-4"
                >
                    <Link
                        href="#bottles"
                        className="w-full sm:w-auto px-8 sm:px-10 md:px-12 py-3.5 sm:py-4 md:py-5 bg-white/95 backdrop-blur-sm text-himalaya text-xs sm:text-sm md:text-base uppercase tracking-[0.2em] sm:tracking-[0.25em] font-semibold rounded-full hover:bg-glacier hover:scale-105 transition-all duration-300 shadow-xl shadow-black/20 text-center"
                    >
                        Explore Collection
                    </Link>
                    <Link
                        href="#vision"
                        className="w-full sm:w-auto px-8 sm:px-10 md:px-12 py-3.5 sm:py-4 md:py-5 border-2 border-white/40 backdrop-blur-sm text-white text-xs sm:text-sm md:text-base uppercase tracking-[0.2em] sm:tracking-[0.25em] font-medium rounded-full hover:bg-white/10 hover:border-white/60 transition-all duration-300 text-center"
                    >
                        Our Vision
                    </Link>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    className="absolute bottom-6 sm:bottom-8 md:bottom-10"
                >
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <ArrowDown className="w-5 h-5 sm:w-6 sm:h-6 text-white/50" />
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    );
}

function BottleShowcaseSection() {
    return (
        <section id="bottles" className="py-16 sm:py-24 md:py-32 bg-white scroll-mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn className="text-center mb-8 sm:mb-10 md:mb-12">
                    <p className="text-xs sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.3em] text-stone mb-4 sm:mb-6">
                        For the Body. For Everyday Life.
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-himalaya font-semibold mb-6 sm:mb-8 leading-tight tracking-wide px-4">
                        Pure hydration, every day
                    </h2>
                    <p className="text-stone/70 max-w-3xl mx-auto text-base sm:text-lg md:text-xl leading-loose tracking-wide px-4 sm:px-6">
                        Ideal for daily hydration, long working hours, travel and recovery — for people who value purity over claims.
                    </p>
                </FadeIn>

                <FadeIn delay={0.2}>
                    <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl max-w-5xl mx-auto">
                        <Image
                            src="/himdhara-bottles-new.jpeg"
                            alt="HimDhara Premium Himalayan Water Bottles Collection"
                            width={1200}
                            height={600}
                            quality={90}
                            className="w-full h-auto object-contain"
                            priority
                        />
                    </div>
                </FadeIn>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mt-12 sm:mt-16">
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
                                className="text-center p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-mist to-ice hover:shadow-2xl hover:shadow-himalaya/10 transition-all duration-500 border border-transparent hover:border-glacier/20 h-full flex flex-col"
                            >
                                <div className="mb-4 sm:mb-6 mx-auto w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-glacier/10 flex items-center justify-center text-glacier">
                                    {bottle.icon}
                                </div>
                                <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-stone/60 bg-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full inline-block mb-4 sm:mb-6">
                                    {bottle.tag}
                                </span>
                                <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-himalaya mb-3 sm:mb-4 font-semibold leading-tight tracking-wide">{bottle.name}</h3>
                                <p className="text-xs sm:text-sm text-stone/60 mb-4 sm:mb-6 uppercase tracking-widest">{bottle.size}</p>
                                <p className="text-sm sm:text-base text-stone leading-loose font-light flex-grow tracking-wide">{bottle.desc}</p>
                            </motion.div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}

// Export just the hero section for now
export { HeroSection, BottleShowcaseSection };
