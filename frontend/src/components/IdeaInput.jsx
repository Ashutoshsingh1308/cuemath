import { Sparkles } from "lucide-react";

export function IdeaInput({ idea, onIdeaChange, onGenerate, loading }) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4 shadow-xl">
      <div className="mb-2 flex items-center gap-2 text-slate-200">
        <Sparkles size={18} />
        <h2 className="text-lg font-semibold">Idea to AI Creative</h2>
      </div>
      <textarea
        value={idea}
        onChange={(event) => onIdeaChange(event.target.value)}
        className="h-28 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm text-slate-100 outline-none ring-blue-500 transition focus:ring-2"
        placeholder="Carousel for parents about why kids forget what they learn..."
      />
      <button
        onClick={onGenerate}
        disabled={loading || !idea.trim()}
        className="mt-3 w-full rounded-xl bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Generating..." : "Generate Entire Carousel"}
      </button>
    </div>
  );
}
