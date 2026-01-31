import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/projects';

export default function ProjectDetail(){
  const { id } = useParams();
  const project = projects.find(p => p.id === id);
  if(!project) return (
    <div className="py-12">
      <h2 className="text-xl font-semibold">Project not found</h2>
      <Link to="/" className="text-teal-600">Back home</Link>
    </div>
  );

  return (
    <section className="py-12">
      <Link to="/" className="text-sm text-gray-500">← Back</Link>
      <h1 className="text-3xl font-bold mt-4">{project.title}</h1>
      <p className="text-gray-700 mt-3">{project.description}</p>
      <div className="mt-4 flex gap-2 flex-wrap text-sm text-gray-600">
        {project.tech.map(t => (
          <span key={t} className="px-2 py-1 border rounded">{t}</span>
        ))}
      </div>
      <div className="mt-6">
        <a href={project.link} className="text-teal-600">View repository / live →</a>
      </div>
    </section>
  );
}
