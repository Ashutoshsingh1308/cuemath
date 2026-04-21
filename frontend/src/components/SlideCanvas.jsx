import { memo } from "react";
import { Rnd } from "react-rnd";
import { motion } from "framer-motion";

function EditableBlock({ value, onChange, className }) {
  return (
    <div
      suppressContentEditableWarning
      contentEditable
      onBlur={(event) => onChange(event.currentTarget.innerText)}
      className={className}
    >
      {value}
    </div>
  );
}

function SlideCanvasComponent({
  slide,
  format,
  brand,
  onUpdateField,
  onUpdateRect,
  setSlideRef,
}) {
  if (!slide) return null;

  return (
    <motion.div
      ref={(node) => setSlideRef(slide.id, node)}
      layout
      className="relative mx-auto overflow-hidden rounded-2xl border border-slate-700 shadow-2xl"
      style={{
        width: format.width,
        height: format.height,
        background: slide.backgroundColor || brand.colors.card,
        fontFamily: brand.fontFamily,
      }}
    >
      <Rnd
        bounds="parent"
        size={{ width: slide.elements.heading.width, height: slide.elements.heading.height }}
        position={{ x: slide.elements.heading.x, y: slide.elements.heading.y }}
        onDragStop={(_e, d) =>
          onUpdateRect(slide.id, "heading", { ...slide.elements.heading, x: d.x, y: d.y })
        }
        onResizeStop={(_e, _dir, ref, _delta, pos) =>
          onUpdateRect(slide.id, "heading", {
            x: pos.x,
            y: pos.y,
            width: parseInt(ref.style.width, 10),
            height: parseInt(ref.style.height, 10),
          })
        }
      >
        <EditableBlock
          value={slide.heading}
          onChange={(value) => onUpdateField(slide.id, "heading", value)}
          className="h-full w-full cursor-move rounded-xl border border-blue-400/20 bg-blue-500/10 p-2 text-3xl font-bold leading-tight text-white"
        />
      </Rnd>

      <Rnd
        bounds="parent"
        size={{ width: slide.elements.body.width, height: slide.elements.body.height }}
        position={{ x: slide.elements.body.x, y: slide.elements.body.y }}
        onDragStop={(_e, d) =>
          onUpdateRect(slide.id, "body", { ...slide.elements.body, x: d.x, y: d.y })
        }
        onResizeStop={(_e, _dir, ref, _delta, pos) =>
          onUpdateRect(slide.id, "body", {
            x: pos.x,
            y: pos.y,
            width: parseInt(ref.style.width, 10),
            height: parseInt(ref.style.height, 10),
          })
        }
      >
        <EditableBlock
          value={slide.subtext}
          onChange={(value) => onUpdateField(slide.id, "subtext", value)}
          className="h-full w-full cursor-move rounded-xl border border-slate-400/20 bg-black/20 p-2 text-lg text-slate-100"
        />
      </Rnd>

      <Rnd
        bounds="parent"
        size={{ width: slide.elements.image.width, height: slide.elements.image.height }}
        position={{ x: slide.elements.image.x, y: slide.elements.image.y }}
        onDragStop={(_e, d) =>
          onUpdateRect(slide.id, "image", { ...slide.elements.image, x: d.x, y: d.y })
        }
        onResizeStop={(_e, _dir, ref, _delta, pos) =>
          onUpdateRect(slide.id, "image", {
            x: pos.x,
            y: pos.y,
            width: parseInt(ref.style.width, 10),
            height: parseInt(ref.style.height, 10),
          })
        }
      >
        <div className="h-full w-full overflow-hidden rounded-xl border border-slate-500/50 bg-slate-800/50">
          {slide.imageUrl ? (
            <img src={slide.imageUrl} alt={slide.visualIdea} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center p-3 text-center text-xs text-slate-300">
              {slide.visualIdea || "No image yet"}
            </div>
          )}
        </div>
      </Rnd>
    </motion.div>
  );
}

export const SlideCanvas = memo(SlideCanvasComponent);
