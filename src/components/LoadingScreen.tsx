import { motion, AnimatePresence } from "framer-motion";

interface Props {
  isLoading: boolean;
}

export default function LoadingScreen({ isLoading }: Props) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
          style={{ background: "#1a1008" }}
        >
          {/* Background subtle glow */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background:
                "radial-gradient(ellipse at center, #6b4f3a 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center gap-8">
            {/* Coffee cup SVG animation */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <svg
                width="72"
                height="72"
                viewBox="0 0 72 72"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Steam lines */}
                <motion.path
                  d="M24 14 Q26 10 24 6"
                  stroke="#E6B980"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: [0, 1, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
                />
                <motion.path
                  d="M36 12 Q38 8 36 4"
                  stroke="#E6B980"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: [0, 1, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                />
                <motion.path
                  d="M48 14 Q50 10 48 6"
                  stroke="#E6B980"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: [0, 1, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
                />
                {/* Cup body */}
                <path
                  d="M14 22 L58 22 L52 58 H20 L14 22Z"
                  fill="#6B4F3A"
                  stroke="#A67C52"
                  strokeWidth="1.5"
                />
                {/* Handle */}
                <path
                  d="M58 28 Q70 28 70 40 Q70 52 58 52"
                  stroke="#A67C52"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Liquid surface */}
                <motion.ellipse
                  cx="36"
                  cy="26"
                  rx="18"
                  ry="4"
                  fill="#E6B980"
                  animate={{ rx: [18, 20, 18] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                {/* Saucer */}
                <ellipse cx="36" cy="60" rx="26" ry="4" fill="#A67C52" opacity="0.6" />
              </svg>
            </motion.div>

            {/* Brand name */}
            <div className="text-center">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-xs tracking-[0.4em] uppercase mb-2"
                style={{ color: "#A67C52", fontFamily: "'Inter', sans-serif" }}
              >
                Welcome to
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="text-3xl font-bold tracking-wide"
                style={{
                  color: "#FDFCFB",
                  fontFamily: "'Outfit', sans-serif",
                }}
              >
                Menata Coffee
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="text-sm mt-1"
                style={{
                  color: "#E6B980",
                  fontFamily: "'Playfair Display', serif",
                  fontStyle: "italic",
                }}
              >
                & Eatery
              </motion.p>
            </div>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="w-48 h-[2px] rounded-full overflow-hidden"
              style={{ background: "rgba(166,124,82,0.2)" }}
            >
              <div
                className="h-full rounded-full loading-bar"
                style={{ background: "linear-gradient(90deg, #6B4F3A, #E6B980)" }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
