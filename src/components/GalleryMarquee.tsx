import { motion } from "framer-motion";
import { GALLERY_IMAGES } from "../lib/constants";

export default function GallerySection() {
  return (
    <section
      className="py-20 md:py-32 overflow-hidden px-6 md:px-12"
      style={{ background: "var(--color-bg)" }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p
            className="text-xs tracking-[0.4em] uppercase mb-4 font-body"
            style={{ color: "var(--color-secondary)" }}
          >
            Galeri
          </p>
          <h2
            className="font-heading text-4xl md:text-5xl font-medium"
            style={{ color: "var(--color-text)" }}
          >
            Potret{" "}
            <span
              className="italic"
              style={{
                background: "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Menata
            </span>
          </h2>
          <p
            className="text-sm mt-4 font-body"
            style={{ color: "var(--color-secondary)" }}
          >
            Ikuti kami di{" "}
            <a
              href="https://www.instagram.com/menatacoffeeeatery/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-medium hover:text-amber-800 transition-colors"
            >
              @menatacoffeeeatery
            </a>
          </p>
        </motion.div>

        {/* Dynamic Grid / Bento Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[160px] md:auto-rows-[240px]">
          {GALLERY_IMAGES.slice(0, 7).map((img, i) => {
            // Balanced pattern for 7 items
            const isLarge = i === 0 || i === 5;
            const isTall = i === 2 || i === 4 || i === 6;
            
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative overflow-hidden rounded-[24px] group ${
                  isLarge ? "col-span-2 row-span-2" : isTall ? "row-span-2" : ""
                }`}
                style={{
                  boxShadow: "0 8px 24px rgba(42,31,26,0.06)",
                }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                  loading="lazy"
                />
                
                {/* Hover Overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center gap-3"
                  style={{
                    background: "rgba(42,31,26,0.4)",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center transform translate-y-4 group-hover:translate-y-0 transition-all duration-500"
                    style={{ background: "rgba(245,241,235,0.2)", border: "1px solid rgba(245,241,235,0.4)" }}
                  >
                    <svg className="w-5 h-5 text-[#F5F1EB]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <span className="text-[#F5F1EB] font-body text-sm tracking-widest uppercase transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-75">
                    View
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View More CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center mt-16"
        >
          <a
            href="https://www.instagram.com/menatacoffeeeatery/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-body font-medium text-base transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            style={{
              background: "var(--color-primary)",
              color: "var(--color-bg)",
              boxShadow: "0 10px 30px rgba(107,66,38,0.2)",
            }}
          >
            Lihat Lebih Banyak di Instagram
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
