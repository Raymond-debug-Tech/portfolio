const journey = [
  "Web basics",
  "JavaScript",
  "React",
  "Tailwind & TypeScript",
  "Next.js",
  "Portfolio",
];

export default function About() {
  return (
    <section id="about" className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-3xl font-bold text-ink">About me</h2>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
          I joined Vyreo Innovations in May 2026 as a beginner. I started with HTML and CSS, moved on to
          JavaScript and React, then Tailwind CSS, TypeScript and Next.js. This portfolio is my final project.
        </p>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {journey.map((step, index) => (
            <li key={step} className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-bold text-accent">
                {index + 1}
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted">Month {index + 1}</p>
                <p className="font-semibold text-ink">{step}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
