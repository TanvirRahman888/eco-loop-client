
export default function HomePage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-green-50 px-6 py-20">
      <section className="mx-auto w-full max-w-3xl text-center">
        <div className="mb-6 inline-flex rounded-full border border-green-200 bg-white px-4 py-2 text-sm font-medium text-green-700">
          Smart Waste Management
        </div>

        <h1 className="text-5xl font-bold tracking-tight text-green-950 sm:text-6xl">
          EcoLoop
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
          A smarter approach to waste collection,
          recycling, and a cleaner environment.
        </p>

        <div className="mt-10">
          <span className="inline-flex items-center gap-2 rounded-lg border border-green-200 bg-white px-5 py-3 text-sm font-medium text-green-800">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-green-600"
            />

            Application foundation initialized
          </span>
        </div>
      </section>
    </main>
  );
}
