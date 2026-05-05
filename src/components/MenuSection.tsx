import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MENU_ITEMS } from "../lib/constants";

export default function MenuSection() {
  const [selectedItem, setSelectedItem] = useState<typeof MENU_ITEMS[0] | null>(null);

  // Triple the items to ensure enough coverage for the marquee loop
  const marqueeItems = [...MENU_ITEMS, ...MENU_ITEMS, ...MENU_ITEMS];

  return (
    <section id="menu" className="py-20 md:py-32 overflow-hidden relative" style={{ background: "var(--color-bg)" }}>
      {/* Background Decoration */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 rounded-full bg-[#D4A373]/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-[#6B4226]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 md:mb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs tracking-[0.5em] uppercase mb-5 font-body font-semibold text-[#D4A373]">
            Signature Collections
          </p>
          <h2 className="font-heading text-6xl md:text-8xl font-medium mb-8 text-[#2A1F1A]">
            Menu <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#D4A373] to-[#6B4226]">Unggulan</span>
          </h2>
          <p className="font-body text-base md:text-lg max-w-2xl mx-auto opacity-70 leading-relaxed text-[#2A1F1A]">
            Geser untuk menemukan kelezatan atau klik untuk detail selengkapnya. 
            Setiap hidangan adalah cerita rasa yang kami kurasi dengan hati.
          </p>
        </motion.div>
      </div>

      {/* Interactive CSS Marquee - Resumes smoothly */}
      <div className="relative w-full py-6 overflow-hidden">
        <div className="flex w-max animate-marquee-infinite hover:pause-marquee cursor-grab active:cursor-grabbing">
          {marqueeItems.map((item, i) => (
            <motion.div
              key={`${item.id}-${i}`}
              className="relative flex-shrink-0 w-[260px] md:w-[340px] aspect-[3/4] mx-3 md:mx-4 rounded-[32px] overflow-hidden group/item shadow-xl transition-all duration-500"
              onClick={() => setSelectedItem(item)}
              whileHover={{ y: -12, scale: 1.02 }}
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover/item:scale-110 pointer-events-none"
                loading="lazy"
              />
              
              {/* Overlay with elegant info */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1310] via-transparent to-transparent opacity-0 group-hover/item:opacity-100 transition-all duration-700 flex flex-col justify-end p-8 backdrop-blur-[1px]">
                <span className="text-[#D4A373] text-[10px] tracking-[0.3em] uppercase mb-2 font-body font-bold">
                  {item.category}
                </span>
                <h3 className="text-white text-2xl md:text-3xl font-heading mb-1 leading-tight">
                  {item.name}
                </h3>
                <div className="flex items-center justify-between mt-3">
                  <p className="text-white font-bold font-body text-lg">{item.price}</p>
                  <span className="text-white/60 text-[9px] uppercase tracking-widest font-body border border-white/20 px-2.5 py-1 rounded-full">
                    Explore
                  </span>
                </div>
              </div>

              {/* Status Badge - Fixed visibility with solid background */}
              {item.tag && (
                <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-[#1A1310] text-[#D4A373] text-[9px] tracking-[0.2em] uppercase font-bold font-body shadow-2xl z-10 border border-[#D4A373]/30">
                  {item.tag}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Drag/Scroll Hint */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-3 opacity-20 pointer-events-none hidden md:flex">
          <div className="w-6 h-px bg-[#2A1F1A]" />
          <span className="text-[9px] uppercase tracking-widest font-bold">Hover to Pause</span>
          <div className="w-6 h-px bg-[#2A1F1A]" />
        </div>
      </div>

      {/* Item Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedItem(null)}
          >
            <div className="absolute inset-0 bg-[#2A1F1A]/80 backdrop-blur-xl" />
            
            <motion.div
              initial={{ scale: 0.9, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 50, opacity: 0 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="relative w-full max-w-5xl bg-[#F5F1EB] rounded-[48px] overflow-hidden flex flex-col md:flex-row shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-8 right-8 w-12 h-12 rounded-full bg-[#2A1F1A]/5 hover:bg-[#2A1F1A]/10 flex items-center justify-center z-20 transition-all active:scale-90"
              >
                <span className="text-xl">✕</span>
              </button>

              <div className="w-full md:w-[45%] aspect-square md:aspect-auto h-[350px] md:h-auto overflow-hidden">
                <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-full object-cover" />
              </div>

              <div className="w-full md:w-[55%] p-10 md:p-16 flex flex-col justify-center">
                <span className="text-xs tracking-[0.5em] uppercase mb-6 block font-body font-bold text-[#D4A373]">
                  {selectedItem.category}
                </span>
                <h3 className="font-heading text-5xl md:text-6xl font-medium mb-6 leading-tight text-[#2A1F1A]">
                  {selectedItem.name}
                </h3>
                <p className="text-3xl font-bold mb-8 font-body text-[#6B4226]">
                  {selectedItem.price}
                </p>
                <p className="font-body text-lg leading-relaxed text-[#2A1F1A]/70 mb-10 italic">
                  "{selectedItem.description}"
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="https://linktr.ee/menatacoffeeeatery"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-grow py-5 rounded-full bg-[#6B4226] text-[#F5F1EB] font-bold text-center hover:shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-3"
                  >
                    <span>💬</span> Pesan Sekarang
                  </a>
                  <button 
                    onClick={() => setSelectedItem(null)}
                    className="px-8 py-5 rounded-full border border-[#D4A373]/30 text-[#6B4226] font-bold hover:bg-[#D4A373]/5 transition-all"
                  >
                    Kembali
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer CTA */}
      <div className="max-w-7xl mx-auto px-6 text-center mt-12 md:mt-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="w-px h-16 bg-gradient-to-b from-[#D4A373]/50 to-transparent" />
          <a
            href="https://linktr.ee/menatacoffeeeatery?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGnciukqsOCNxt2f6rfgh1f3l6WJbp2YbUNxnH1hWubpxaadBAIz3i41wOskdc_aem_w5tgjhaAWQRTus5LzZC0ag"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 px-12 py-6 rounded-full font-body font-bold text-base transition-all duration-300 border border-[#D4A373]/30 text-[#6B4226] hover:bg-[#6B4226] hover:text-[#F5F1EB] hover:border-transparent hover:shadow-2xl shadow-xl"
          >
            Lihat Menu & Info Lengkap
            <span className="transition-transform duration-300 group-hover:translate-x-2">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
