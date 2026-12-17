
"use client";

import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(`Website message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href = `mailto:nusratmdn2013@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#05070a] px-6 pb-16 pt-32 text-white sm:px-10">
      <div className="w-full max-w-2xl">
        <div className="text-center">
          <p className="font-mono text-xs tracking-[0.3em] text-cyan-400">
            COMMUNICATION INTERFACE / 006
          </p>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">
            Contact<span className="text-cyan-400">.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
            Have an idea, a project or simply want to connect?
            Feel free to get in touch.
          </p>
        </div>

        <div className="mt-12 rounded-xl border border-cyan-400/20 bg-[#09121a] p-6 sm:p-9">
          <div className="mb-8 text-center">
            <p className="font-mono text-[10px] tracking-[0.25em] text-slate-500">
              DIRECT CHANNEL
            </p>
            <a
              href="mailto:nusratmdn2013@gmail.com"
              className="mt-3 inline-block break-all text-sm text-cyan-300 transition hover:text-white sm:text-base"
            >
              nusratmdn2013@gmail.com
            </a>
          </div>

          <div className="mb-8 border-t border-white/10" />

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block font-mono text-[10px] tracking-widest text-slate-400"
              >
                YOUR NAME
              </label>
              <input
                id="contact-name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-md border border-white/10 bg-[#050b11] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block font-mono text-[10px] tracking-widest text-slate-400"
              >
                YOUR EMAIL
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-md border border-white/10 bg-[#050b11] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-[10px] tracking-widest text-slate-400"
              >
                MESSAGE
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Write your message..."
                className="w-full resize-y rounded-md border border-white/10 bg-[#050b11] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-md border border-cyan-400/50 bg-cyan-400/10 px-5 py-3 font-mono text-xs tracking-[0.2em] text-cyan-200 transition hover:bg-cyan-300 hover:text-black"
            >
              SEND MESSAGE
            </button>
          </form>

          <p className="mt-5 text-center text-xs leading-6 text-slate-600">
            This temporary form opens your email application to send the message.
            A direct website submission system can be connected later.
          </p>
        </div>

        <p className="mt-8 text-center font-mono text-[10px] tracking-widest text-slate-600">
          NM // CONNECTION ESTABLISHED
        </p>
      </div>
    </main>
  );
}
