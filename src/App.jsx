import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import Hero from "./components/Hero";
import LoveLetter from "./components/LoveLetter";
import Reasons from "./components/Reasons";
import Surprise from "./components/Surprise";
import MusicPlayer from "./components/MusicPlayer";
import Footer from "./components/Footer";
import HeartCursor from "./components/HeartCursor";


const reasons = [
  { icon: "🥰", text: "Your smile melts my heart." },
  { icon: "🤍", text: "You care for me like no one else." },
  { icon: "🕊️", text: "You are my peace." },
  { icon: "🌟", text: "You support my dreams." },
  { icon: "🎶", text: "Your laugh is my favorite sound." },
  { icon: "🌈", text: "You make my world brighter." },
  { icon: "💖", text: "You are beautiful inside and out." },
  { icon: "💌", text: "You understand me." },
  { icon: "✨", text: "You make ordinary days special." },
  { icon: "♾️", text: "You are my forever Kajukatli ❤️" }
];

const sectionFade = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const loveLetterRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const handleScrollToLetter = () => {
    loveLetterRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const navItems = useMemo(
    () => [
      { id: "hero", label: "Home" },
      { id: "letter", label: "Love Letter" },
      { id: "reasons", label: "Reasons" },
      { id: "surprise", label: "Surprise" }
    ],
    []
  );

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <HeartCursor />
      <div className="fixed top-4 right-4 z-50 flex items-center gap-3">
        <nav className="hidden items-center gap-4 rounded-full bg-white/70 px-4 py-2 text-sm font-semibold shadow-soft backdrop-blur dark:bg-slate-900/70 md:flex">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="text-pink-600 hover:text-rose-500">
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => setDarkMode((prev) => !prev)}
          className="rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-pink-600 shadow-soft transition hover:scale-105 hover:bg-white dark:bg-slate-900/80"
        >
          {darkMode ? "Light Mode ✨" : "Dark Mode 🌙"}
        </button>
      </div>

      <section id="hero">
        <Hero onScrollToLetter={handleScrollToLetter} />
      </section>

      <motion.section
        id="letter"
        ref={loveLetterRef}
        className="section-padding heart-pattern"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionFade}
        transition={{ duration: 0.8 }}
      >
        <LoveLetter />
      </motion.section>

      <motion.section
        id="reasons"
        className="section-padding bg-gradient-to-b from-pink-50 via-white to-rose-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionFade}
        transition={{ duration: 0.8 }}
      >
        <Reasons reasons={reasons} />
      </motion.section>

      <motion.section
        id="surprise"
        className="section-padding bg-gradient-to-r from-rose-100 via-pink-100 to-purple-100 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionFade}
        transition={{ duration: 0.8 }}
      >
        <Surprise />
      </motion.section>

      <MusicPlayer />
      <Footer />
    </div>
  );
}
