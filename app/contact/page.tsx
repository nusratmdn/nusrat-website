
"use client";

import { useState, type FormEvent } from "react";
import Reveal from "@/app/components/Reveal";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(`Website message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href =
      `mailto:nusratmdn2013@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <main className="min-h-screen bg-[#05070A] px-6 pb-28 pt-36 text-white sm:px-10 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[10px] tracking-[0.3em] text-cyan-300">
          COMMUNICATION / 006
        </p>

        <div className="mt-12 grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <Reveal><section>
            <h1 className="text-5xl font-medium tracking-tight sm:text-7xl">
              Let's
              <br />
              connect<span className="text-cyan-300">.</span>
            </h1>

            <p className="mt-8 max-w-sm text-sm leading-8 text-slate-400">
              Have an idea, want to discuss a project, or simply want to
              connect? Send me a message.
            </p>

            <div className="mt-16 border-t border-white/10 pt-6">
              <p className="font-mono text-[9px] tracking-[0.25em] text-slate-500">
                DIRECT CHANNEL
              </p>
              <a
                href="mailto:nusratmdn2013@gmail.com"
                className="mt-4 inline-block break-all text-sm text-cyan-300 transition hover:text-white"
              >
                nusratmdn2013@gmail.com
              </a>
            </div>

            <div className="mt-8">
              <p className="font-mono text-[9px] tracking-[0.25em] text-slate-500">
                SOCIAL CHANNELS
              </p>

              <div className="mt-4 flex flex-col items-start gap-4">
                <a
                  href="https://www.instagram.com/nusrat_mdn/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-slate-300 transition hover:text-cyan-300"
                >
                  Instagram ↗
                </a>

                <a
                  href="https://www.youtube.com/@nusratmdn"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-slate-300 transition hover:text-cyan-300"
                >
                  YouTube ↗
                </a>
              </div>
            </div>
          </section></Reveal>

          <Reveal delay={0.12}><section className="relative">
            <div className="absolute -inset-5 bg-cyan-400/[0.025] blur-2xl" />

            <div className="relative border-y border-cyan-300/20 py-8 sm:px-8">
              <div className="mb-9 flex items-center justify-between">
                <p className="font-mono text-[10px] tracking-[0.2em] text-cyan-300">
                  NEW MESSAGE
                </p>
                <span className="font-mono text-[9px] text-slate-600">
                  NM / 006
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-3 block font-mono text-[9px] tracking-[0.2em] text-slate-500"
                  >
                    01 — YOUR NAME
                  </label>
                  <input
                    id="contact-name"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter your name"
                    className="w-full border-b border-white/15 bg-transparent py-3 text-sm text-white outline-none transition placeholder:text-slate-700 focus:border-cyan-300"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-3 block font-mono text-[9px] tracking-[0.2em] text-slate-500"
                  >
                    02 — EMAIL ADDRESS
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="w-full border-b border-white/15 bg-transparent py-3 text-sm text-white outline-none transition placeholder:text-slate-700 focus:border-cyan-300"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-3 block font-mono text-[9px] tracking-[0.2em] text-slate-500"
                  >
                    03 — MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Write your message..."
                    className="w-full resize-y border-b border-white/15 bg-transparent py-3 text-sm leading-7 text-white outline-none transition placeholder:text-slate-700 focus:border-cyan-300"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-between border border-cyan-300/40 px-5 py-4 font-mono text-[10px] tracking-[0.2em] text-cyan-200 transition duration-300 hover:bg-cyan-300 hover:text-[#05070A]"
                >
                  <span>PREPARE MESSAGE</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </button>
              </form>

              <p className="mt-5 text-[10px] leading-6 text-slate-600">
                Your default email application will open with your message
                prepared for sending.
              </p>
            </div>
          </section></Reveal>
        </div>
      </div>
    </main>
  );
}
