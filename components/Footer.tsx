import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-muted sm:flex-row">
        <p>© 2026 {site.name}. Built with Next.js.</p>
        <a href="#top" className="font-medium hover:text-accent">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
