import React from 'react';

const reels = new Array(6).fill(0).map((_,i)=>({id:i+1, label:`Reel ${i+1}`}));

export default function Reels(){
  return (
    <section id="reels" className="py-12">
      <div className="section-title mb-6"><h2>Reels</h2></div>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {reels.map(r => (
          <div key={r.id} className="rounded-lg h-36 flex items-center justify-center" style={{background:'linear-gradient(180deg, rgba(0,0,0,0.3), rgba(0,0,0,0.15))', border:'1px solid rgba(255,255,255,0.03)'}}>{r.label}</div>
        ))}
      </div>
    </section>
  );
}
