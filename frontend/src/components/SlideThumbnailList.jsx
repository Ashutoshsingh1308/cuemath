import { motion } from "framer-motion";

export function SlideThumbnailList({ slides, selectedSlideId, onSelect }) {
  return (
    <div className="space-y-3">
      {slides.map((slide) => (
        <motion.button
          whileHover={{ scale: 1.01 }}
          key={slide.id}
          onClick={() => onSelect(slide.id)}
          className={`w-full rounded-xl border p-3 text-left transition ${
            selectedSlideId === slide.id
              ? "border-blue-500 bg-slate-800"
              : "border-slate-700 bg-slate-900 hover:border-slate-500"
          }`}
        >
          <p className="text-xs text-slate-400">Slide {slide.order}</p>
          <p className="text-sm font-semibold text-slate-100">{slide.heading}</p>
          <p className="line-clamp-2 text-xs text-slate-400">{slide.subtext}</p>
        </motion.button>
      ))}
    </div>
  );
}
