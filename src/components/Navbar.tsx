import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, BRAND } from "../lib/constants";

export default function Navbar() {
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 50);

      if (current > lastScrollY.current && current > 100) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      lastScrollY.current = current;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: visible ? 0 : -80, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled ? "bg-[rgba(245,241,235,0.85)] backdrop-blur-xl border-b border-[rgba(212,163,115,0.15)] shadow-sm py-3" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => handleNavClick("#home")}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition-transform duration-500 group-hover:rotate-[360deg] shadow-lg border border-white/10"
                style={{
                  background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))",
                  color: "var(--color-bg)",
                  fontFamily: "var(--font-heading)",
                }}
              >
                M
              </div>
              <div className="flex flex-col">
                <span
                  className="font-bold text-lg tracking-wider font-heading leading-none"
                  style={{ color: scrolled ? "var(--color-text)" : "var(--color-bg)" }}
                >
                  Menata
                </span>
                <span
                  className="text-[10px] uppercase tracking-[0.2em] font-body opacity-70"
                  style={{ color: scrolled ? "var(--color-primary)" : "var(--color-accent)" }}
                >
                  Coffee & Eatery
                </span>
              </div>
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-10">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-sm font-medium tracking-widest uppercase transition-all duration-300 relative group font-body"
                  style={{ color: scrolled ? "var(--color-text)" : "var(--color-bg)" }}
                >
                  {link.label}
                  <span
                    className="absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full"
                    style={{ background: scrolled ? "var(--color-primary)" : "var(--color-accent)" }}
                  />
                </button>
              ))}
              
              <a
                href={`https://wa.me/${BRAND.whatsapp}?text=Halo%20Menata%20Coffee%2C%20saya%20ingin%20reservasi`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 font-body"
                style={{
                  background: scrolled ? "var(--color-primary)" : "rgba(245,241,235,0.1)",
                  border: scrolled ? "1px solid transparent" : "1px solid rgba(232,192,125,0.4)",
                  color: scrolled ? "var(--color-bg)" : "var(--color-bg)",
                  boxShadow: scrolled ? "0 4px 15px rgba(107,66,38,0.2)" : "none",
                  backdropFilter: scrolled ? "none" : "blur(8px)",
                }}
              >
                Reserve Table
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex flex-col gap-1.5 p-2 rounded-full transition-colors"
              style={{
                background: scrolled ? "rgba(107,66,38,0.05)" : "rgba(245,241,235,0.1)",
                backdropFilter: "blur(8px)",
                color: scrolled ? "var(--color-text)" : "var(--color-bg)",
              }}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 right-0 z-[999] pt-24 pb-8 px-6"
            style={{
              background: "rgba(245,241,235,0.98)",
              backdropFilter: "blur(20px)",
              borderBottom: "1px solid rgba(212,163,115,0.2)",
              boxShadow: "0 10px 30px rgba(42,31,26,0.1)",
            }}
          >
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="w-full text-left py-3 px-4 rounded-xl text-lg font-medium hover:bg-[rgba(212,163,115,0.1)] transition-colors"
                    style={{
                      fontFamily: "var(--font-heading)",
                      color: "var(--color-text)",
                    }}
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.05 }}
                className="mt-6"
              >
                <a
                  href={`https://wa.me/${BRAND.whatsapp}?text=Halo%20Menata%20Coffee%2C%20saya%20ingin%20reservasi`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full py-4 rounded-full text-base font-medium shadow-md"
                  style={{
                    background: "var(--color-primary)",
                    color: "var(--color-bg)",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  Reserve Table
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
