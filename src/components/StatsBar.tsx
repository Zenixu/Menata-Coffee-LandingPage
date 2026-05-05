import { motion } from "framer-motion";
import { STATS } from "../lib/constants";

export default function StatsBar() {
  return (
    <section
      className="relative py-12 px-6"
      style={{
        background: "linear-gradient(135deg, #2A1F1A 0%, var(--color-primary) 100%)",
        overflow: "hidden",
      }}
    >
      {/* Subtle pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, var(--color-accent) 1px, transparent 0)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.1,
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col items-center text-center gap-1 relative"
            >
              <div
                className="text-3xl md:text-4xl lg:text-5xl font-medium font-heading tracking-wide"
                style={{
                  color: "var(--color-accent)",
                }}
              >
                {stat.value}
                {stat.suffix && (
                  <span className="text-xl ml-0.5">{stat.suffix}</span>
                )}
              </div>
              <div
                className="text-[10px] md:text-xs tracking-[0.2em] uppercase font-body opacity-80"
                style={{
                  color: "var(--color-bg)",
                }}
              >
                {stat.label}
              </div>

              {/* Divider (not after last) */}
              {i < STATS.length - 1 && (
                <div
                  className="absolute -right-4 md:-right-2 top-1/2 -translate-y-1/2 w-px h-8 hidden sm:block"
                  style={{ background: "rgba(232,192,125,0.1)" }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
