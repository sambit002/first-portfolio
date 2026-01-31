import React from 'react';

const skills = [
  { name: 'React', level: 90 },
  { name: 'TypeScript', level: 80 },
  { name: 'Node.js', level: 75 },
  { name: 'Testing', level: 70 },
  { name: 'AWS', level: 65 }
];

export default function Skills(){
  return (
    <section id="skills" className="py-12">
      <div className="section-title mb-6"><h2>Skills</h2></div>
      <div className="grid sm:grid-cols-2 gap-4">
        {skills.map(s => (
          <div key={s.name} className="p-4 rounded-lg" style={{background:'linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.02))', border:'1px solid rgba(255,255,255,0.03)'}}>
            <div className="flex items-center justify-between">
              <div className="font-medium">{s.name}</div>
              <div className="text-sm muted">{s.level}%</div>
            </div>
            <div className="h-2 bg-black/10 rounded-full mt-3 overflow-hidden">
              <div style={{ width: `${s.level}%` }} className="h-full spotify-fill" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
