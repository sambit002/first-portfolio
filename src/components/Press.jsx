import React from 'react';

const quotes = [
  { id: 1, text: '"A dazzling tour de force solo..." — Review A', source: 'Backstage' },
  { id: 2, text: '"Nails...high notes..." — Review B', source: 'City Beat' },
  { id: 3, text: '"An unforgettable performance." — Review C', source: 'Times' }
];

export default function Press(){
  return (
    <section id="press" className="py-12">
      <div className="section-title mb-6"><h2>Press</h2></div>
      <div className="space-y-6">
        {quotes.map(q => (
          <blockquote key={q.id} className="pl-4 border-l-4" style={{borderColor:'rgba(255,255,255,0.06)'}}>
            <p className="italic muted">{q.text}</p>
            <footer className="mt-2 text-sm muted">{q.source}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
