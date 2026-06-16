import { GenerationStudio } from "@/components/GenerationStudio";

export default function HomePage() {
  return (
    <main className="min-h-screen px-5 py-8 md:px-10">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8">
          <p className="mb-2 text-sm uppercase tracking-[0.25em] text-slate-400">
            Generative media workspace
          </p>
          <h1 className="text-4xl font-semibold md:text-6xl">
            GenFlow Studio
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Generate, compare, and export media through a provider-independent
            workflow built for creators and teams.
          </p>
        </header>

        <GenerationStudio />
      </div>
    </main>
  );
}
