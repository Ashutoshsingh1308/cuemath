import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Download, Save } from "lucide-react";
import { IdeaInput } from "./components/IdeaInput";
import { SlideThumbnailList } from "./components/SlideThumbnailList";
import { SlideCanvas } from "./components/SlideCanvas";
import { EditorPanel } from "./components/EditorPanel";
import { api } from "./api/client";
import { useStudioStore } from "./store/useStudioStore";
import { BRAND_THEMES, FORMATS } from "./utils/constants";
import { exportAllSlidesAsZip, exportSlideAsPng } from "./utils/exportSlides";
import { saveProject } from "./utils/storage";

function App() {
  const nodeMapRef = useRef(new Map());
  const [error, setError] = useState("");
  const {
    idea,
    title,
    format,
    template,
    slides,
    selectedSlideId,
    loading,
    generatingImages,
    setIdea,
    setFormat,
    setTemplate,
    setLoading,
    setSlidesFromAI,
    selectSlide,
    updateSlideField,
    updateElementRect,
    replaceSlide,
    regenerateAll,
  } = useStudioStore();

  const selectedSlide = useMemo(
    () => slides.find((slide) => slide.id === selectedSlideId),
    [slides, selectedSlideId]
  );
  const selectedFormat = FORMATS[format];
  const brand = BRAND_THEMES[template];

  const setSlideRef = (id, node) => {
    if (node) nodeMapRef.current.set(id, node);
  };

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    try {
      const payload = await api.generateContent(idea, template);
      setSlidesFromAI(payload);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!selectedSlide) return;
    useStudioStore.setState({ generatingImages: true });
    try {
      const image = await api.generateImage(selectedSlide.imagePrompt || selectedSlide.visualIdea);
      replaceSlide(selectedSlide.id, { imageUrl: image.imageUrl });
    } catch (err) {
      setError(err.message);
    } finally {
      useStudioStore.setState({ generatingImages: false });
    }
  };

  const handleRegenerateSlide = async () => {
    if (!selectedSlide) return;
    try {
      const regen = await api.regenerateSlide(idea, selectedSlide.order - 1, selectedSlide);
      replaceSlide(selectedSlide.id, {
        heading: regen.heading,
        subtext: regen.subtext,
        visualIdea: regen.visualIdea,
        imagePrompt: regen.prompt || regen.visualIdea,
        cta: regen.cta || "",
      });
    } catch (err) {
      setError(err.message);
    }
  };

  const handleRegenerateAll = async () => {
    setLoading(true);
    try {
      const payload = await api.generateContent(idea, template);
      regenerateAll(payload);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = () => {
    saveProject({ title, idea, format, template, slides });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-4 p-4">
        <aside className="col-span-3 space-y-4">
          <IdeaInput idea={idea} onIdeaChange={setIdea} onGenerate={handleGenerate} loading={loading} />
          <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4">
            <h3 className="mb-3 text-sm font-semibold">Style Controls</h3>
            <select
              value={format}
              onChange={(event) => setFormat(event.target.value)}
              className="mb-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-sm"
            >
              {Object.entries(FORMATS).map(([value, item]) => (
                <option key={value} value={value}>
                  {item.label}
                </option>
              ))}
            </select>
            <select
              value={template}
              onChange={(event) => setTemplate(event.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-sm"
            >
              {Object.entries(BRAND_THEMES).map(([value, item]) => (
                <option key={value} value={value}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
          <SlideThumbnailList slides={slides} selectedSlideId={selectedSlideId} onSelect={selectSlide} />
        </aside>

        <main className="col-span-6">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase text-slate-400">Social Media Studio</p>
                <h1 className="text-xl font-bold">{title || "Ready-to-post creative editor"}</h1>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-2 text-xs hover:bg-slate-800"
                >
                  <Save size={14} /> Save
                </button>
                <button
                  onClick={() => exportAllSlidesAsZip(slides, nodeMapRef.current)}
                  disabled={!slides.length}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold hover:bg-emerald-500 disabled:opacity-50"
                >
                  <Download size={14} /> Download All
                </button>
              </div>
            </div>
            {selectedSlide ? (
              <SlideCanvas
                slide={selectedSlide}
                format={selectedFormat}
                brand={brand}
                onUpdateField={updateSlideField}
                onUpdateRect={updateElementRect}
                setSlideRef={setSlideRef}
              />
            ) : (
              <div className="flex h-[420px] items-center justify-center rounded-xl border border-dashed border-slate-700 text-slate-400">
                Generate a carousel to start editing.
              </div>
            )}
            {error && <p className="mt-3 text-sm text-rose-400">{error}</p>}
          </motion.div>
        </main>

        <aside className="col-span-3">
          <EditorPanel
            slide={selectedSlide}
            generatingImages={generatingImages}
            onFieldChange={(field, value) => selectedSlide && updateSlideField(selectedSlide.id, field, value)}
            onBgChange={(value) => selectedSlide && updateSlideField(selectedSlide.id, "backgroundColor", value)}
            onGenerateImage={handleGenerateImage}
            onRegenerateSlide={handleRegenerateSlide}
            onExportCurrent={() =>
              selectedSlide &&
              exportSlideAsPng(nodeMapRef.current.get(selectedSlide.id), `slide-${selectedSlide.order}`)
            }
          />
          <button
            onClick={handleRegenerateAll}
            disabled={loading || !idea.trim()}
            className="mt-3 w-full rounded-xl bg-violet-600 px-3 py-2 text-sm font-medium hover:bg-violet-500 disabled:opacity-50"
          >
            One-click Regenerate Entire Carousel
          </button>
        </aside>
      </div>
    </div>
  );
}

export default App;
