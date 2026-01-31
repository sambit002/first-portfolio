import React from "react";
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="py-12">
      <div className="section-title mb-6"><h2>Selected Projects</h2></div>
      <div className="grid sm:grid-cols-2 gap-8">
        {projects.map(p => (
          <article key={p.id} className="project-card rounded-2xl overflow-hidden glow-effect reveal-on-scroll">
            <div className="h-44 bg-black/10 flex items-center justify-center text-muted parallax static-disturb" data-speed="0.04">Image</div>
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{p.title}</h3>
                  <p className="text-sm muted mt-2">{p.short}</p>
                </div>
                <div className="text-sm sepia"><Link to={`/projects/${p.id}`}>View →</Link></div>
              </div>
              <div className="mt-4 flex gap-2 flex-wrap text-xs muted">
                {p.tech.map(t => (
                  <span key={t} className="px-2 py-1 rounded tag-accent">{t}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
