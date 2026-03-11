import { motion } from "framer-motion";

export default function Reasons({ reasons }) {
  return (
    <div className="mx-auto max-w-6xl">
      <p className="text-sm uppercase tracking-[0.25em] text-rose-400">10 Reasons 🌹</p>
      <h2 className="mt-3 font-display text-3xl text-pink-600 md:text-4xl">
        Why I Love You So Much
      </h2>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((reason, index) => (
          <motion.div
            key={reason.text}
            whileHover={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="rounded-3xl bg-white/90 p-6 shadow-soft ring-1 ring-pink-100 hover:shadow-glow"
          >
            <div className="flex items-center justify-between">
              <span className="text-3xl">{reason.icon}</span>
              <span className="text-xs font-semibold text-rose-400">#{index + 1}</span>
            </div>
            <p className="mt-4 text-lg font-semibold text-slate-700">{reason.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
