import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TESTIMONIALS } from "../lib/constants";

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="reviews"
      className="section-pad px-6 md:px-12"
      style={{
        background: "linear-gradient(135deg, #1A1310 0%, #2A1F1A 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      <div
        className="absolute top-0 left-0 w-full h-full opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, var(--color-accent) 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10"
        style={{
          background: "radial-gradient(circle, var(--color-primary) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <p
            className="text-xs tracking-[0.4em] uppercase mb-4 font-body"
            style={{ color: "var(--color-secondary)" }}
          >
            Kata Mereka
          </p>
          <h2
            className="font-heading text-4xl md:text-5xl font-medium mb-6"
            style={{ color: "var(--color-bg)" }}
          >
            Ulasan{" "}
            <span
              className="italic"
              style={{
                background: "linear-gradient(135deg, var(--color-accent), var(--color-secondary))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Pelanggan Kami
            </span>
          </h2>
          {/* Stars */}
          <div className="flex justify-center gap-1.5 mb-3">
            {[1, 2, 3, 4, 5].map((s) => (
              <svg key={s} className="w-5 h-5 text-[#E8C07D]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            ))}
          </div>
          <p
            className="text-sm font-body opacity-70"
            style={{ color: "var(--color-bg)" }}
          >
            4.9/5 berdasarkan 1.3K+ ulasan
          </p>
        </motion.div>

        {/* Featured testimonial */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-14"
          >
            <div
              className="max-w-4xl mx-auto p-10 md:p-14 rounded-[32px] text-center relative shadow-2xl"
              style={{
                background: "rgba(245,241,235,0.03)",
                border: "1px solid rgba(232,192,125,0.15)",
                backdropFilter: "blur(12px)",
              }}
            >
              {/* Quote mark */}
              <div
                className="absolute -top-8 left-1/2 -translate-x-1/2 text-8xl font-accent leading-none"
                style={{ color: "var(--color-accent)", opacity: 0.3 }}
              >
                "
              </div>

              {/* Stars */}
              <div className="flex justify-center gap-1.5 mb-8">
                {[...Array(TESTIMONIALS[active].rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-[#E8C07D]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>

              <p
                className="text-xl md:text-2xl lg:text-3xl leading-relaxed mb-10 font-accent italic"
                style={{
                  color: "rgba(245,241,235,0.9)",
                }}
              >
                "{TESTIMONIALS[active].text}"
              </p>

              <div className="flex items-center justify-center gap-5">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg shadow-lg border border-white/10"
                  style={{
                    background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))",
                    color: "var(--color-bg)",
                    fontFamily: "var(--font-heading)",
                  }}
                >
                  {TESTIMONIALS[active].avatar}
                </div>
                <div className="text-left">
                  <div
                    className="font-semibold text-base font-body tracking-wide"
                    style={{ color: "var(--color-bg)" }}
                  >
                    {TESTIMONIALS[active].name}
                  </div>
                  <div
                    className="text-sm font-body mt-0.5 opacity-80"
                    style={{ color: "var(--color-secondary)" }}
                  >
                    {TESTIMONIALS[active].role} · {TESTIMONIALS[active].date}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Selector cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.button
              key={t.name}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -4 }}
              className="p-5 rounded-[20px] text-left transition-all duration-300"
              style={{
                background:
                  active === i
                    ? "rgba(107,66,38,0.4)"
                    : "rgba(245,241,235,0.03)",
                border:
                  active === i
                    ? "1px solid rgba(232,192,125,0.5)"
                    : "1px solid rgba(245,241,235,0.08)",
                boxShadow: active === i ? "0 10px 20px rgba(0,0,0,0.2)" : "none",
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 border border-white/5"
                  style={{
                    background:
                      active === i
                        ? "linear-gradient(135deg, var(--color-primary), var(--color-secondary))"
                        : "rgba(107,66,38,0.3)",
                    color: "var(--color-bg)",
                    fontFamily: "var(--font-heading)",
                  }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div
                    className="text-sm font-medium leading-none mb-1 font-body"
                    style={{ color: "var(--color-bg)" }}
                  >
                    {t.name}
                  </div>
                  <div
                    className="text-[11px] font-body opacity-70"
                    style={{ color: "var(--color-secondary)" }}
                  >
                    {t.role}
                  </div>
                </div>
              </div>
              <div className="flex gap-0.5">
                {[...Array(t.rating)].map((_, si) => (
                  <svg key={si} className="w-3.5 h-3.5 text-[#E8C07D]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
