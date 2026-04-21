import { create } from "zustand";
import { BRAND_THEMES } from "../utils/constants";

const defaultElements = () => ({
  heading: { x: 32, y: 32, width: 470, height: 120 },
  body: { x: 32, y: 170, width: 470, height: 220 },
  image: { x: 85, y: 410, width: 370, height: 220 },
});

function normalizeSlides(slides = []) {
  return slides.map((slide, idx) => ({
    id: crypto.randomUUID(),
    order: idx + 1,
    heading: slide.heading || "",
    subtext: slide.subtext || "",
    visualIdea: slide.visualIdea || "",
    cta: slide.cta || "",
    imagePrompt: slide.prompt || slide.visualIdea || "",
    imageUrl: "",
    backgroundColor: idx % 2 ? "#1e293b" : "#0f172a",
    textColor: "#f8fafc",
    elements: defaultElements(),
  }));
}

export const useStudioStore = create((set, get) => ({
  idea: "",
  title: "",
  format: "carousel",
  template: "cuemath",
  slides: [],
  selectedSlideId: null,
  loading: false,
  generatingImages: false,
  brand: BRAND_THEMES.cuemath,
  setIdea: (idea) => set({ idea }),
  setFormat: (format) => set({ format }),
  setTemplate: (template) => set({ template, brand: BRAND_THEMES[template] }),
  setLoading: (loading) => set({ loading }),
  setSlidesFromAI: (payload) => {
    const normalized = normalizeSlides(payload.slides);
    set({
      title: payload.title || "Untitled Carousel",
      slides: normalized,
      selectedSlideId: normalized[0]?.id || null,
    });
  },
  selectSlide: (id) => set({ selectedSlideId: id }),
  updateSlideField: (id, field, value) =>
    set({
      slides: get().slides.map((slide) =>
        slide.id === id ? { ...slide, [field]: value } : slide
      ),
    }),
  updateElementRect: (id, key, rect) =>
    set({
      slides: get().slides.map((slide) =>
        slide.id === id
          ? { ...slide, elements: { ...slide.elements, [key]: rect } }
          : slide
      ),
    }),
  replaceSlide: (id, nextData) =>
    set({
      slides: get().slides.map((slide) =>
        slide.id === id ? { ...slide, ...nextData } : slide
      ),
    }),
  regenerateAll: (payload) => {
    const normalized = normalizeSlides(payload.slides);
    set({ title: payload.title || get().title, slides: normalized, selectedSlideId: normalized[0]?.id });
  },
}));
