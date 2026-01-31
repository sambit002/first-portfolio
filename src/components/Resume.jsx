import React from 'react';

export default function Resume(){
  return (
    <section id="resume" className="py-12">
      <div className="section-title mb-6"><h2>Resumé</h2></div>

      <div className="grid md:grid-cols-2 gap-8 muted">
        <div>
          <h3 className="text-lg font-medium sepia">Television</h3>
          <ul className="list-disc ml-5 mt-3">
            <li>Show A — Guest Star</li>
            <li>Show B — Supporting</li>
            <li>Show C — Recurring</li>
          </ul>

          <h3 className="text-lg font-medium mt-6 sepia">Film</h3>
          <ul className="list-disc ml-5 mt-3">
            <li>Movie X — Supporting</li>
            <li>Movie Y — Lead</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-medium sepia">Theatre</h3>
          <ul className="list-disc ml-5 mt-3">
            <li>Production 1 — Role</li>
            <li>Production 2 — Role</li>
          </ul>

          <h3 className="text-lg font-medium mt-6 sepia">Training & Skills</h3>
          <ul className="list-disc ml-5 mt-3">
            <li>Formal training, workshops, certifications</li>
            <li>Special skills and techniques</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
