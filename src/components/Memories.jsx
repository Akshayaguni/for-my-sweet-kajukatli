import { useState } from "react";
import { motion } from "framer-motion";
import Lightbox from "./Lightbox";

export default function Memories({ memories }) {
  const [selected, setSelected] = useState(null);

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex items-center justify-between gap-6">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-rose-400">Our Memories 📸</p>
          <h2 className="mt-3 font-display text-3xl text-pink-600 md:text-4xl">
            Moments That Glow
          </h2>
        </div>
        <span className="hidden rounded-full bg-white/70 px-4 py-2 text-sm font-semibold text-rose-500 shadow-soft md:inline-flex">
          Click any photo 💞
        </span>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {memories.map((item, index) => (
          <motion.button
            key={item.src}
            type="button"
            whileHover={{ scale: 1.03 }}
            onClick={() => setSelected(item)}
            className="group overflow-hidden rounded-3xl bg-white/80 shadow-soft"
          >
            <img
              src={item.src}
              alt={item.caption}
              className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
              loading={index > 1 ? "lazy" : "eager"}
            />
            <div className="bg-white/90 px-5 py-4 text-left">
              <p className="text-base font-semibold text-slate-700">{item.caption}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <Lightbox image={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
