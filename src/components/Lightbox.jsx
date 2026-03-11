import { motion } from "framer-motion";

export default function Lightbox({ image, onClose }) {
  if (!image) return null;

  return (
    <div className="lightbox-backdrop" onClick={onClose} role="presentation">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="relative max-w-3xl overflow-hidden rounded-3xl bg-white shadow-soft"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full bg-white/80 px-3 py-1 text-sm font-semibold text-rose-500 shadow-soft"
        >
          Close
        </button>
        <img src={image.src} alt={image.caption} className="max-h-[70vh] w-full object-cover" />
        <div className="px-6 py-4">
          <p className="text-lg font-semibold text-slate-700">{image.caption}</p>
        </div>
      </motion.div>
    </div>
  );
}
