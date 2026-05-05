import { motion } from "framer-motion";
import { MARQUEE_ITEMS } from "../lib/constants";

interface Props {
  reverse?: boolean;
  bgClass?: string;
}

export default function MarqueeBanner({ reverse = false, bgClass = "" }: Props) {
  // Triple items for seamless looping
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className={`py-6 overflow-hidden ${bgClass} border-y`}
      style={{
        background: bgClass ? undefined : "rgba(212,163,115,0.03)",
        borderColor: "rgba(212,163,115,0.1)",
      }}
    >
      <motion.div
        className="flex whitespace-nowrap"
        animate={{
          x: reverse ? ["-33.33%", "0%"] : ["0%", "-33.33%"],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 30,
            ease: "linear",
          },
        }}
      >
        {items.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-6 mx-8 flex-shrink-0"
          >
            <span
              className="text-sm md:text-base font-medium tracking-[0.3em] uppercase"
              style={{
                fontFamily: "var(--font-heading)",
                color: "var(--color-primary)",
              }}
            >
              {item}
            </span>
            <div
              className="w-2 h-2 rounded-full flex-shrink-0 rotate-45"
              style={{ background: "var(--color-accent)" }}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

