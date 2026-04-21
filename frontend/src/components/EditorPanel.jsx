import { Download, RefreshCcw, WandSparkles } from "lucide-react";

export function EditorPanel({
  slide,
  onFieldChange,
  onBgChange,
  onGenerateImage,
  onRegenerateSlide,
  onExportCurrent,
  generatingImages,
}) {
  if (!slide) return null;

  return (
    <div className="space-y-3 rounded-2xl border border-slate-700 bg-slate-900/70 p-4">
      <h3 className="text-sm font-semibold text-slate-100">Slide Editor</h3>
      <input
        value={slide.heading}
        onChange={(event) => onFieldChange("heading", event.target.value)}
        className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-sm text-slate-100"
      />
      <textarea
        value={slide.subtext}
        onChange={(event) => onFieldChange("subtext", event.target.value)}
        className="h-24 w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-sm text-slate-100"
      />
      <textarea
        value={slide.imagePrompt}
        onChange={(event) => onFieldChange("imagePrompt", event.target.value)}
        className="h-20 w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-xs text-slate-100"
      />
      <input
        type="color"
        value={slide.backgroundColor}
        onChange={(event) => onBgChange(event.target.value)}
        className="h-10 w-full rounded-lg border border-slate-700 bg-slate-950"
      />

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={onGenerateImage}
          disabled={generatingImages}
          className="flex items-center justify-center gap-1 rounded-lg bg-indigo-600 px-2 py-2 text-xs font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
        >
          <WandSparkles size={14} /> Image
        </button>
        <button
          onClick={onRegenerateSlide}
          className="flex items-center justify-center gap-1 rounded-lg bg-amber-600 px-2 py-2 text-xs font-medium text-white hover:bg-amber-500"
        >
          <RefreshCcw size={14} /> Regenerate
        </button>
      </div>
      <button
        onClick={onExportCurrent}
        className="flex w-full items-center justify-center gap-1 rounded-lg border border-slate-600 bg-slate-800 px-2 py-2 text-xs text-slate-100 hover:bg-slate-700"
      >
        <Download size={14} /> Download PNG
      </button>
    </div>
  );
}
