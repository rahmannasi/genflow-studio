"use client";

import { useState } from "react";
import { presets } from "@/lib/presets";
import type { GenerationResult } from "@/types/generation";

export function GenerationStudio() {
  const [prompt, setPrompt] = useState(
    "Luxury architectural visualization of a modern Istanbul office"
  );
  const [presetId, setPresetId] = useState("instagram-post");
  const [kind, setKind] = useState<"image" | "video">("image");
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generate() {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          presetId,
          kind,
          providerId: "mock"
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Generation failed.");
      }

      setResult(data);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Generation failed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
        <div className="mb-5 flex flex-wrap gap-3">
          {(["image", "video"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setKind(item)}
              className={`rounded-full px-4 py-2 text-sm ${
                kind === item
                  ? "bg-white text-slate-950"
                  : "bg-white/10 text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <label className="mb-2 block text-sm text-slate-300">Prompt</label>
        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          rows={8}
          className="w-full rounded-2xl border border-white/10 bg-black/20 p-4 outline-none focus:border-white/30"
        />

        <label className="mb-2 mt-5 block text-sm text-slate-300">
          Export preset
        </label>
        <select
          value={presetId}
          onChange={(event) => setPresetId(event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-slate-950 p-4"
        >
          {presets.map((preset) => (
            <option key={preset.id} value={preset.id}>
              {preset.name} — {preset.ratio}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={generate}
          disabled={loading}
          className="mt-6 w-full rounded-2xl bg-white px-5 py-4 font-semibold text-slate-950 disabled:opacity-60"
        >
          {loading ? "Generating..." : "Generate demo"}
        </button>

        {error ? (
          <p className="mt-4 rounded-xl bg-red-500/10 p-3 text-red-200">
            {error}
          </p>
        ) : null}
      </div>

      <div className="flex min-h-[480px] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-black/20 p-5">
        {result?.outputUrl ? (
          <div className="w-full">
            <img
              src={result.outputUrl}
              alt="Generated preview"
              className="w-full rounded-2xl"
            />
            <p className="mt-3 text-sm text-slate-400">
              Provider: {result.providerId} · Status: {result.status}
            </p>
          </div>
        ) : (
          <div className="max-w-sm text-center text-slate-400">
            Your generated media preview will appear here.
          </div>
        )}
      </div>
    </section>
  );
}
