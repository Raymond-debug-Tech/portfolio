import { site } from "@/data/site";

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-5xl px-6 py-24 md:py-36">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">{site.role}</p>
      <h1 className="mt-4 text-4xl font-bold leading-tight text-ink md:text-6xl">
        Hi, I&apos;m {site.name},<br />a frontend developer.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        I spent six months at Vyreo Innovations learning to build websites with HTML, CSS, JavaScript,
        React, Tailwind CSS, TypeScript and Next.js.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href="#practice"
          className="rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
        >
          See my practice
        </a>
        <a
          href="#contact"
          className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-ink transition hover:border-accent hover:text-accent"
        >
          Contact me
        </a>
      </div>
    </section>
  );
}
