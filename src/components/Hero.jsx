import { motion } from "framer-motion";

const hearts = Array.from({ length: 10 });

export default function Hero({ onScrollToLetter }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-romantic-gradient px-6 pb-16 pt-32 text-white">
      <div className="absolute inset-0">
        {hearts.map((_, index) => (
          <span
            key={index}
            className="floating-heart text-3xl"
            style={{
              left: `${(index * 9 + 8) % 90}%`,
              top: `${(index * 11 + 12) % 80}%`,
              animationDelay: `${index * 0.6}s`
            }}
          >
            💖
          </span>
        ))}
      </div>

      <div className="relative mx-auto flex max-w-5xl flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="glow-text font-display text-4xl md:text-6xl lg:text-7xl"
        >
          Kajukatli, I Love You ❤️
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg font-medium text-white/90 md:text-2xl"
        >
          You are sweeter than kaju katli and more precious than my heartbeat.
        </motion.p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={onScrollToLetter}
          className="mt-10 rounded-full bg-white/90 px-8 py-4 text-lg font-semibold text-pink-600 shadow-glow transition hover:bg-white"
        >
          Click for My Heart 💖
        </motion.button>
        <motion.div
          className="mt-12 flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-white/80"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <span className="h-px w-10 bg-white/60" />
          For My Sweet Kajukatli
          <span className="h-px w-10 bg-white/60" />
        </motion.div>
      </div>
    </div>
  );
}
