import React from 'react';

const items = new Array(8).fill(0).map((_,i)=>({id:i+1, label:`Image ${i+1}`}));

export default function Gallery(){
  return (
    <section id="gallery" className="py-12">
      <div className="section-title mb-6"><h2>Gallery</h2></div>
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 gallery-grid">
        {items.map(it => (
          <div key={it.id} className="rounded-lg h-40 flex items-center justify-center" style={{background:'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))', border:'1px solid rgba(255,255,255,0.03)'}}>{it.label}</div>
        ))}
      </div>
    </section>
  );
}
