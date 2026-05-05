import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FEATURES } from "../lib/constants";

export default function AmbienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.0]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section
      id="ambience"
      ref={sectionRef}
      className="section-pad px-6 md:px-12 overflow-hidden"
      style={{ background: "rgba(245,241,235,0.4)" }} // Slightly off-bg color for contrast
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Main image */}
            <div
              className="relative rounded-[32px] overflow-hidden"
              style={{
                height: "640px",
                boxShadow: "0 40px 80px rgba(42,31,26,0.12)",
              }}
            >
              <motion.img
                src="/images/courtyard.webp"
                alt="Outdoor Courtyard Menata Coffee"
                className="w-full h-full object-cover"
                style={{ scale: imgScale, y: imgY }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(42,31,26,0.5) 0%, transparent 50%)",
                }}
              />

              {/* Floating label */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.7 }}
                className="absolute bottom-8 left-8 right-8 p-5 rounded-[24px]"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                }}
              >
                <p
                  className="text-white text-lg font-medium mb-1 font-heading tracking-wide"
                >
                  🌿 Outdoor Courtyard
                </p>
                <p
                  className="text-sm font-body"
                  style={{
                    color: "rgba(255,255,255,0.8)",
                  }}
                >
                  Nikmati kopi di taman outdoor kami yang asri & nyaman
                </p>
              </motion.div>
            </div>

            {/* Small accent image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -top-8 -right-8 w-48 h-48 rounded-[24px] overflow-hidden hidden lg:block"
              style={{
                boxShadow: "0 20px 50px rgba(42,31,26,0.15)",
                border: "4px solid var(--color-bg)",
              }}
            >
              <img
                src="/images/Menu/img144.webp"
                alt="Signature Coffee Detail"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Right — Text content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center text-center lg:text-left"
          >
            <p
              className="text-xs tracking-[0.4em] uppercase mb-6 font-body"
              style={{ color: "var(--color-secondary)" }}
            >
              Suasana & Ambience
            </p>

            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] mb-6 font-heading"
              style={{ color: "var(--color-text)" }}
            >
              Tempat di Mana{" "}
              <span
                className="italic"
                style={{
                  background: "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Waktu Berhenti
              </span>
            </h2>

            <p
              className="text-xl leading-relaxed mb-6 font-accent italic mx-auto lg:mx-0 max-w-lg"
              style={{ color: "var(--color-primary)" }}
            >
              "Sebuah hidden gem di Cianjur yang menawarkan ketenangan sesungguhnya"
            </p>

            <p
              className="text-base leading-relaxed mb-12 font-body opacity-80 mx-auto lg:mx-0 max-w-xl"
              style={{ color: "var(--color-text)" }}
            >
              Menata Coffee hadir dengan konsep modern-natural yang memadukan elemen
              kayu, tanaman hijau, dan pencahayaan hangat. Courtyard outdoor kami
              menjadi ruang favorit untuk bekerja, bersantai, atau sekadar menikmati
              kopi dalam kesunyian.
            </p>

            {/* Features grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 mb-12">
              {FEATURES.map((feat, i) => (
                <motion.div
                  key={feat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.6 }}
                  className="flex flex-col items-center lg:items-start gap-3 p-5 rounded-[20px] transition-all hover:-translate-y-1 hover:shadow-lg text-center lg:text-left"
                  style={{
                    background: "rgba(255,255,255,0.6)",
                    border: "1px solid rgba(212,163,115,0.15)",
                  }}
                >
                  <span className="text-2xl">{feat.icon}</span>
                  <span
                    className="text-sm font-medium font-heading"
                    style={{ color: "var(--color-text)" }}
                  >
                    {feat.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Stats accent */}
            <div className="flex items-center justify-center lg:justify-start gap-10">
              <div>
                <div
                  className="text-4xl font-medium font-heading mb-1"
                  style={{ color: "var(--color-primary)" }}
                >
                  4.9
                </div>
                <div
                  className="text-xs font-body opacity-60 uppercase tracking-wider"
                  style={{ color: "var(--color-text)" }}
                >
                  ⭐ Rating Google
                </div>
              </div>
              <div
                className="w-px h-12"
                style={{ background: "rgba(212,163,115,0.3)" }}
              />
              <div>
                <div
                  className="text-4xl font-medium font-heading mb-1"
                  style={{ color: "var(--color-primary)" }}
                >
                  1.3K+
                </div>
                <div
                  className="text-xs font-body opacity-60 uppercase tracking-wider"
                  style={{ color: "var(--color-text)" }}
                >
                  Ulasan
                </div>
              </div>
              <div
                className="w-px h-12 hidden sm:block"
                style={{ background: "rgba(212,163,115,0.3)" }}
              />
              <div className="hidden sm:block">
                <div
                  className="text-4xl font-medium font-heading mb-1"
                  style={{ color: "var(--color-primary)" }}
                >
                  💎
                </div>
                <div
                  className="text-xs font-body opacity-60 uppercase tracking-wider"
                  style={{ color: "var(--color-text)" }}
                >
                  Hidden Gem
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
