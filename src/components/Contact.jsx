import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-12 animate-fade-up">
      <div className="section-title mb-4"><h2>Contact</h2></div>
      <p className="mb-4 muted">Prefer email? <a href="mailto:you@example.com" className="sepia">you@example.com</a>. Find me on <a href="https://github.com/" className="sepia">GitHub</a> and <a href="https://www.linkedin.com/" className="sepia">LinkedIn</a>. Use the form below to send a message.</p>
      <div className="max-w-md">
        <form className="space-y-3">
          <input className="w-full rounded px-3 py-2 bg-black/10 border border-white/6" placeholder="Name" />
          <input className="w-full rounded px-3 py-2 bg-black/10 border border-white/6" placeholder="Email" />
          <input className="w-full rounded px-3 py-2 bg-black/10 border border-white/6" placeholder="Subject" />
          <textarea className="w-full rounded px-3 py-2 bg-black/10 border border-white/6" rows="4" placeholder="Message" />
          <div className="flex items-center gap-3">
            <button className="btn-solid px-4 py-2 rounded glow-effect">Send</button>
            <span className="text-sm muted">This is a placeholder form — integrate an API to receive messages.</span>
          </div>
        </form>
      </div>
    </section>
  );
}
