import PracticeCard from "@/components/PracticeCard";
import { practice } from "@/data/practice";

export default function Practice() {
  return (
    <section id="practice" className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-3xl font-bold text-ink">My Practice</h2>
        <p className="mt-3 text-muted">
          Four small exercises from the programme: the code, and the result running on localhost.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {practice.map((item) => (
            <PracticeCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
