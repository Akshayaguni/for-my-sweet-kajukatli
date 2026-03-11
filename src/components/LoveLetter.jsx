import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const letterText =
  "Dear Kajukatli, from the day you came into my life, everything has felt softer and brighter. " +
  "You are my happiness, my peace, my forever. Every heartbeat of mine whispers your name. " +
  "When you smile, the world pauses just to admire you, and when you laugh, my worries disappear. " +
  "I love the way you care for me, the way you understand my silence, and the way you make ordinary moments feel magical. " +
  "With you, love feels like home, like warmth, like the sweetest melody that never fades. " +
  "I promise to keep holding your hand, to keep choosing you, and to keep loving you more every day. " +
  "You are my forever Kajukatli, and I am so grateful for the beautiful love we share.";

export default function LoveLetter() {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let index = 0;
    // Typewriter cadence keeps the letter gentle and readable.
    const timer = setInterval(() => {
      index += 1;
      setDisplayedText(letterText.slice(0, index));
      if (index >= letterText.length) {
        clearInterval(timer);
      }
    }, 22);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mx-auto max-w-5xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="soft-card shadow-glow"
      >
        <p className="text-sm uppercase tracking-[0.25em] text-pink-500">Love Letter 💌</p>
        <h2 className="mt-3 font-script text-3xl text-rose-500 md:text-4xl">
          A Love Note for Kajukatli
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-slate-700 dark:text-slate-200">
          <span className="typewriter-caret pr-1">{displayedText}</span>
        </p>
      </motion.div>
    </div>
  );
}
