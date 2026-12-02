import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="text-3xl font-bold text-ink">Skills</h2>
      <p className="mt-3 text-muted">The technologies I learned during the internship.</p>

      <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {skills.map(({ name, icon: Icon }) => (
          <li
            key={name}
            className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 p-6 text-center transition hover:border-accent"
          >
            <Icon className="text-4xl text-accent" aria-hidden="true" />
            <span className="font-medium text-ink">{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
