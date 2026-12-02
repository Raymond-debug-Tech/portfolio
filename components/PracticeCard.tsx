import Image from "next/image";
import type { PracticeItem } from "@/data/practice";

export default function PracticeCard({ title, weeks, text, codeImage, previewImage }: PracticeItem) {
  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="grid grid-cols-2 gap-px bg-slate-200">
        <figure className="bg-slate-50">
          <Image
            src={codeImage}
            alt={`${title} code in VS Code`}
            width={800}
            height={500}
            className="aspect-[8/5] w-full object-cover object-top"
          />
          <figcaption className="px-3 py-2 text-xs text-muted">Code</figcaption>
        </figure>
        <figure className="bg-slate-50">
          <Image
            src={previewImage}
            alt={`${title} running on localhost`}
            width={800}
            height={500}
            className="aspect-[8/5] w-full object-cover object-top"
          />
          <figcaption className="px-3 py-2 text-xs text-muted">Result on localhost</figcaption>
        </figure>
      </div>
      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-accent">{weeks}</p>
        <h3 className="mt-1 text-xl font-bold text-ink">{title}</h3>
        <p className="mt-2 text-muted">{text}</p>
      </div>
    </article>
  );
}
