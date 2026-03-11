import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function Surprise() {
  const [revealed, setRevealed] = useState(false);

  const handleReveal = () => {
    setRevealed(true);
    // Confetti burst for the surprise moment.
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.6 },
      colors: ["#ff5fa2", "#ff9de2", "#b75cff", "#ffc2d1"]
    });
  };

  return (
    <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[40px] bg-white/70 p-10 text-center shadow-soft">
      <div className="absolute -top-8 left-10 animate-float text-4xl">💖</div>
      <div className="absolute -bottom-8 right-10 animate-float text-4xl">💝</div>

      <p className="text-sm uppercase tracking-[0.25em] text-rose-400">Surprise 🎁</p>
      <h2 className="mt-3 font-display text-3xl text-pink-600 md:text-4xl">
        A Sweet Question For You
      </h2>

      <button
        type="button"
        onClick={handleReveal}
        className="mx-auto mt-8 rounded-full bg-rose-500 px-8 py-4 text-lg font-semibold text-white shadow-glow transition hover:scale-105"
      >
        Special Surprise for Kajukatli 💝
      </button>

      {revealed && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mt-8 rounded-3xl bg-white/90 px-6 py-6 text-2xl font-semibold text-rose-500 shadow-soft"
        >
          Will You Stay With Me Forever, Kajukatli? ❤️
        </motion.div>
      )}
    </div>
  );
}
