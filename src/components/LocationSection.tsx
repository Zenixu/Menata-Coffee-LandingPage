import { motion } from "framer-motion";
import { BRAND, OPENING_HOURS } from "../lib/constants";
import { useOpenStatus } from "../hooks/useOpenStatus";

export default function LocationSection() {
  const { isOpen, currentHours, nextEvent } = useOpenStatus();

  return (
    <section
      id="location"
      className="section-pad px-6 md:px-12"
      style={{ background: "var(--color-bg)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <p
            className="text-xs tracking-[0.4em] uppercase mb-4 font-body"
            style={{ color: "var(--color-secondary)" }}
          >
            Temukan Kami
          </p>
          <h2
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-medium mb-5"
            style={{ color: "var(--color-text)" }}
          >
            Lokasi &{" "}
            <span
              className="italic"
              style={{
                background: "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Jam Buka
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-stretch">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 rounded-[32px] overflow-hidden relative"
            style={{
              height: "100%",
              minHeight: "420px",
              boxShadow: "0 24px 60px rgba(42,31,26,0.08)",
              border: "1px solid rgba(212,163,115,0.2)",
            }}
          >
            <iframe
              title="Menata Coffee Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.551817454807!2d107.12628812502758!3d-6.822432843085203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6831c64fb195c7%3A0x1fa40364a64dd81c!2sMenata%20Coffee%20%26%20Eatery!5e0!3m2!1sen!2sid!4v1714918928374!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "sepia(20%) saturate(90%) contrast(90%)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* Status */}
            <div
              className="p-6 rounded-[24px]"
              style={{
                background: isOpen
                  ? "rgba(34,197,94,0.05)"
                  : "rgba(239,68,68,0.05)",
                border: `1px solid ${isOpen ? "rgba(34,197,94,0.2)" : "rgba(239,68,68,0.2)"}`,
              }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="relative flex h-3 w-3">
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                    style={{ background: isOpen ? "#4ade80" : "#f87171" }}
                  />
                  <span
                    className="relative inline-flex rounded-full h-3 w-3"
                    style={{ background: isOpen ? "#22c55e" : "#ef4444" }}
                  />
                </span>
                <span
                  className="font-semibold text-base font-body tracking-wide"
                  style={{
                    color: isOpen ? "#16a34a" : "#dc2626",
                  }}
                >
                  {isOpen ? "Buka Sekarang" : "Sedang Tutup"}
                </span>
              </div>
              <p
                className="text-sm font-body"
                style={{ color: "var(--color-text)", opacity: 0.7 }}
              >
                {currentHours} — {nextEvent}
              </p>
            </div>

            {/* Address */}
            <div
              className="p-6 rounded-[24px]"
              style={{
                background: "rgba(255,255,255,0.6)",
                border: "1px solid rgba(212,163,115,0.15)",
                boxShadow: "0 10px 30px rgba(42,31,26,0.02)",
              }}
            >
              <div className="flex items-start gap-4">
                <span className="text-2xl mt-1 opacity-80">📍</span>
                <div>
                  <p
                    className="font-semibold text-base mb-2 font-body"
                    style={{ color: "var(--color-text)" }}
                  >
                    Alamat
                  </p>
                  <p
                    className="text-sm leading-relaxed font-body"
                    style={{ color: "var(--color-text)", opacity: 0.8 }}
                  >
                    {BRAND.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Opening hours */}
            <div
              className="p-6 rounded-[24px]"
              style={{
                background: "rgba(255,255,255,0.6)",
                border: "1px solid rgba(212,163,115,0.15)",
                boxShadow: "0 10px 30px rgba(42,31,26,0.02)",
              }}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl opacity-80">🕐</span>
                <span
                  className="font-semibold text-base font-body"
                  style={{ color: "var(--color-text)" }}
                >
                  Jam Operasional
                </span>
              </div>
              <ul className="space-y-3">
                {OPENING_HOURS.map((h) => (
                  <li
                    key={h.days}
                    className="flex justify-between items-center text-sm font-body border-b border-[#D4A373]/10 pb-2 last:border-0 last:pb-0"
                  >
                    <span style={{ color: "var(--color-text)", opacity: 0.8 }}>
                      {h.days}
                    </span>
                    <span
                      className="font-medium"
                      style={{ color: "var(--color-primary)" }}
                    >
                      {h.open} – {h.close}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action buttons */}
            <div className="grid grid-cols-2 gap-4 mt-2">
              <a
                href={BRAND.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-4 rounded-full font-semibold text-sm transition-all duration-300 hover:-translate-y-1 font-body"
                style={{
                  background: "var(--color-primary)",
                  color: "var(--color-bg)",
                  boxShadow: "0 10px 20px rgba(107,66,38,0.2)",
                }}
              >
                <span>🗺️</span> Maps
              </a>
              <a
                href={`https://wa.me/${BRAND.whatsapp}?text=Halo%20Menata%20Coffee!`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-4 rounded-full font-semibold text-sm transition-all duration-300 hover:-translate-y-1 font-body"
                style={{
                  background: "#25D366",
                  color: "#fff",
                  boxShadow: "0 10px 20px rgba(37,211,102,0.2)",
                }}
              >
                <span>💬</span> WhatsApp
              </a>
            </div>

            {/* Instagram */}
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-4 rounded-full font-semibold text-sm transition-all duration-300 hover:-translate-y-1 font-body mt-1"
              style={{
                background: "linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)",
                color: "#fff",
                boxShadow: "0 10px 20px rgba(253,29,29,0.2)",
              }}
            >
              📸 @menatacoffeeeatery
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
