"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/fade-in";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  const [formType, setFormType] = useState<"general" | "business">("general");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <section className="relative pt-48 md:pt-60 pb-20 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #1a3a5c 0%, #2d5a7b 50%, #4a8baa 100%)" }} />
        <div className="hero-gradient absolute inset-0" />
        <div className="relative z-10 max-w-4xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20 text-center pt-20 pb-10">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-xs uppercase tracking-[0.3em] text-glacier/60 mb-4">Contact</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="font-serif text-3xl md:text-5xl text-white font-semibold mb-6">Get in touch</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="text-white/60 text-lg max-w-xl mx-auto">
            Whether you&apos;re a consumer, business, or investor — we&apos;d love to hear from you.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-8 sm:px-12 md:px-16 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            <div className="lg:col-span-2">
              <FadeIn>
                <h2 className="font-serif text-2xl text-himalaya mb-8">Reach us directly</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-ice flex items-center justify-center text-glacier-dark flex-shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-stone mb-1">Email</p>
                      <a href="mailto:himdharawater@gmail.com" className="text-himalaya hover:text-glacier-dark transition-colors">himdharawater@gmail.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-ice flex items-center justify-center text-glacier-dark flex-shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-stone mb-1">Phone</p>
                      <a href="tel:+917037730870" className="text-himalaya hover:text-glacier-dark transition-colors block">+91 7037730870</a>
                      <a href="tel:+917296971152" className="text-himalaya hover:text-glacier-dark transition-colors block">+91 7296971152</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-ice flex items-center justify-center text-glacier-dark flex-shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-stone mb-1">Offices</p>
                      <p className="text-himalaya">Jaipur, Rajasthan</p>
                      <p className="text-himalaya">Uttarakhand, India</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-3">
              <FadeIn delay={0.1}>
                <div className="flex gap-2 mb-8">
                  {(["general", "business"] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => { setFormType(type); setSubmitted(false); }}
                      className={`px-5 py-2.5 text-sm uppercase tracking-[0.1em] rounded-full transition-all duration-300 ${formType === type
                        ? "bg-himalaya text-white"
                        : "bg-mist text-stone hover:bg-ice"
                        }`}
                    >
                      {type === "general" ? "General Inquiry" : "Business Inquiry"}
                    </button>
                  ))}
                </div>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-16 bg-mist rounded-3xl"
                  >
                    <div className="w-16 h-16 rounded-full bg-ice flex items-center justify-center text-glacier-dark mx-auto mb-6">
                      <Send className="w-7 h-7" />
                    </div>
                    <h3 className="font-serif text-2xl text-himalaya mb-3">Message sent</h3>
                    <p className="text-stone">We&apos;ll get back to you within 24 hours.</p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-sm text-glacier-dark hover:text-himalaya transition-colors uppercase tracking-wider"
                    >
                      Send another
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs uppercase tracking-[0.15em] text-stone mb-2">Full Name</label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 bg-mist rounded-xl border-0 text-himalaya placeholder:text-stone/40 focus:outline-none focus:ring-2 focus:ring-glacier/30 transition-all"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-[0.15em] text-stone mb-2">Email</label>
                        <input
                          type="email"
                          required
                          className="w-full px-4 py-3 bg-mist rounded-xl border-0 text-himalaya placeholder:text-stone/40 focus:outline-none focus:ring-2 focus:ring-glacier/30 transition-all"
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>

                    {formType === "business" && (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-xs uppercase tracking-[0.15em] text-stone mb-2">Company</label>
                            <input
                              type="text"
                              className="w-full px-4 py-3 bg-mist rounded-xl border-0 text-himalaya placeholder:text-stone/40 focus:outline-none focus:ring-2 focus:ring-glacier/30 transition-all"
                              placeholder="Company name"
                            />
                          </div>
                          <div>
                            <label className="block text-xs uppercase tracking-[0.15em] text-stone mb-2">Business Type</label>
                            <select className="w-full px-4 py-3 bg-mist rounded-xl border-0 text-himalaya focus:outline-none focus:ring-2 focus:ring-glacier/30 transition-all">
                              <option>Hotel / Resort</option>
                              <option>Restaurant / Cafe</option>
                              <option>Corporate Office</option>
                              <option>Events / Weddings</option>
                              <option>Distributor</option>
                              <option>Other</option>
                            </select>
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs uppercase tracking-[0.15em] text-stone mb-2">Phone</label>
                          <input
                            type="tel"
                            className="w-full px-4 py-3 bg-mist rounded-xl border-0 text-himalaya placeholder:text-stone/40 focus:outline-none focus:ring-2 focus:ring-glacier/30 transition-all"
                            placeholder="+91 XXXXX XXXXX"
                          />
                        </div>
                      </>
                    )}

                    <div>
                      <label className="block text-xs uppercase tracking-[0.15em] text-stone mb-2">Message</label>
                      <textarea
                        required
                        rows={5}
                        className="w-full px-4 py-3 bg-mist rounded-xl border-0 text-himalaya placeholder:text-stone/40 focus:outline-none focus:ring-2 focus:ring-glacier/30 transition-all resize-none"
                        placeholder={formType === "business" ? "Tell us about your requirements..." : "How can we help?"}
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full sm:w-auto px-8 py-3.5 bg-himalaya text-white text-sm uppercase tracking-[0.15em] font-medium rounded-full hover:bg-himalaya/90 transition-colors duration-300 flex items-center gap-2"
                    >
                      Send Message <Send className="w-4 h-4" />
                    </motion.button>
                  </form>
                )}
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
