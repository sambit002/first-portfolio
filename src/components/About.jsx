import React from "react";

export default function About() {
  return (
    <section id="about" className="py-12 animate-fade-up">
      <div className="section-title mb-4"><h2>About Me</h2></div>
      <p className="mb-4 muted">I am a software engineer with experience building full-stack applications, designing APIs, and deploying services to the cloud. I enjoy mentoring and writing clean, testable code. My work focuses on performance, observability, and developer experience.</p>
      <p className="muted">Current focus areas: distributed systems, TypeScript-first frontends, and infrastructure automation. I like to open-source helpful tools and write about engineering tradeoffs.</p>
    </section>
  );
}
