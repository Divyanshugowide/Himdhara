import Link from "next/link";
import { Droplets } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-himalaya text-white/70">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-32">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <Droplets className="w-6 h-6 text-glacier" />
              <span className="font-serif text-2xl text-white font-semibold tracking-wide">
                HimDhara
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/50">
              Pure Himalayan water sourced from the untouched springs of
              Uttarakhand, bottled with integrity.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <h4 className="text-xs uppercase tracking-[0.3em] text-white/40 mb-2">
              Explore
            </h4>
            <div className="flex flex-col gap-4">
              {[
                { href: "/source", label: "Our Source" },
                { href: "/products", label: "Products" },
                { href: "/purity", label: "Purity & Process" },
                { href: "/sustainability", label: "Sustainability" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-base hover:text-white transition-colors duration-300 py-1"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <h4 className="text-xs uppercase tracking-[0.3em] text-white/40 mb-2">
              Business
            </h4>
            <div className="flex flex-col gap-4">
              {[
                { href: "/business", label: "For Hotels & Cafes" },
                { href: "/business", label: "Corporate" },
                { href: "/business", label: "Events & Weddings" },
                { href: "/contact", label: "Contact Us" },
              ].map((link, i) => (
                <Link
                  key={i}
                  href={link.href}
                  className="text-base hover:text-white transition-colors duration-300 py-1"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <h4 className="text-xs uppercase tracking-[0.3em] text-white/40 mb-2">
              Contact
            </h4>
            <div className="flex flex-col gap-4 text-base">
              <p className="py-1">Jaipur, Rajasthan</p>
              <p className="py-1">Uttarakhand, India</p>
              <a
                href="mailto:himdharawater@gmail.com"
                className="hover:text-white transition-colors duration-300 py-1"
              >
                himdharawater@gmail.com
              </a>
              <a
                href="tel:+917037730870"
                className="hover:text-white transition-colors duration-300 py-1"
              >
                +91 7037730870
              </a>
              <a
                href="tel:+917296971152"
                className="hover:text-white transition-colors duration-300 py-1"
              >
                +91 7296971152
              </a>
            </div>
          </div>
        </div>

        <div className="section-divider mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} HimDhara Water Pvt. Ltd. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Shipping Policy"].map(
              (item) => (
                <Link
                  key={item}
                  href="#"
                  className="text-xs text-white/30 hover:text-white/60 transition-colors duration-300"
                >
                  {item}
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
