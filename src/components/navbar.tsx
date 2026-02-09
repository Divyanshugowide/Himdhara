"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/source", label: "Our Source" },
  { href: "/products", label: "Products" },
  { href: "/purity", label: "Purity & Process" },
  { href: "/sustainability", label: "Sustainability" },
  { href: "/business", label: "For Business" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isScrolled = mounted && scrolled;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
          ? "bg-white/90 backdrop-blur-xl shadow-sm border-b border-glacier/20"
          : "bg-transparent"
          }`}
      >
        <div className="max-w-5xl mx-auto px-8 sm:px-12 lg:px-16">
          <div className="flex items-center justify-between h-24">
            <Link href="/" className="flex items-center gap-4 group">
              <div className="relative transition-transform duration-500 group-hover:scale-110">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <path
                    d="M20 4L8 16C4 20 4 26 8 30C12 34 18 34 22 30L36 16L20 4Z"
                    fill={isScrolled ? "#1a2332" : "#ffffff"}
                    fillOpacity="1"
                  />
                  <path
                    d="M16 20C16 20 18 24 20 24C22 24 24 20 24 20"
                    stroke={isScrolled ? "#8bbdd4" : "#c8e6f0"}
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="opacity-80"
                  />
                </svg>
              </div>
              <span
                className={`font-serif text-2xl sm:text-3xl font-bold tracking-tight transition-all duration-500 ${isScrolled ? "text-himalaya" : "text-white"
                  }`}
              >
                HimDhara
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.filter(link => ["Home", "Our Source", "Products", "Contact"].includes(link.label)).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[10px] lg:text-[11px] tracking-[0.2em] lg:tracking-[0.3em] uppercase font-bold transition-all duration-300 hover:text-glacier ${isScrolled ? "text-himalaya" : "text-white/80"
                    }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="hidden xl:flex items-center gap-8">
                {navLinks.filter(link => !["Home", "Our Source", "Products", "Contact"].includes(link.label)).map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-[10px] lg:text-[11px] tracking-[0.2em] lg:tracking-[0.3em] uppercase font-bold transition-all duration-300 hover:text-glacier ${isScrolled ? "text-himalaya" : "text-white/80"
                      }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors duration-300 ${isScrolled ? "text-himalaya" : "text-white"
                }`}
              aria-label="Toggle Menu"
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-himalaya flex flex-col items-center justify-center gap-8 md:hidden"
          >
            <div className="absolute top-8 right-8">
              <button
                onClick={() => setMenuOpen(false)}
                className="text-white p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={32} />
              </button>
            </div>
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-white text-2xl tracking-[0.2em] uppercase font-serif hover:text-glacier transition-colors"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
