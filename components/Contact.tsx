"use client";

import { useState, type FormEvent } from "react";
import { FaGithub } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "sent" | "error";
type Errors = { name?: string; email?: string; message?: string };

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Required-field checks
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const newErrors: Errors = {};
    if (!name) newErrors.name = "Please enter your name.";
    if (!email) newErrors.email = "Please enter your email.";
    else if (!/^\S+@\S+\.\S+$/.test(email)) newErrors.email = "Please enter a valid email.";
    if (!message) newErrors.message = "Please write a message.";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // Send to Formspree
    setStatus("sending");
    try {
      const response = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Request failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 px-4 py-3 text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-indigo-100";

  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-20">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-ink">Let&apos;s talk</h2>
          <p className="mt-3 text-muted">
            Have a question or an opportunity? Send me a message and I&apos;ll get back to you.
          </p>
          <ul className="mt-8 space-y-4">
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 text-ink hover:text-accent">
                <HiOutlineMail className="text-xl text-accent" /> {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-ink hover:text-accent"
              >
                <FaGithub className="text-xl text-accent" /> GitHub
              </a>
            </li>
          </ul>
        </div>

        {status === "sent" ? (
          <div className="flex flex-col items-start justify-center rounded-xl border border-slate-200 bg-slate-50 p-8">
            <h3 className="text-xl font-bold text-ink">Thank you!</h3>
            <p className="mt-2 text-muted">Your message has been sent. I&apos;ll reply soon.</p>
            <button onClick={() => setStatus("idle")} className="mt-6 font-semibold text-accent hover:underline">
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium text-ink">Name</label>
              <input id="name" name="name" type="text" className={inputClass} />
              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium text-ink">Email</label>
              <input id="email" name="email" type="email" className={inputClass} />
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-medium text-ink">Message</label>
              <textarea id="message" name="message" rows={5} className={inputClass} />
              {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send message"}
            </button>
            {status === "error" && (
              <p className="text-sm text-red-600">Something went wrong. Please try again or email me directly.</p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
