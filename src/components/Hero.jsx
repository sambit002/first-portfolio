import React from "react";

export default function Hero() {
  return (
    <section className="py-20 hero-wrap">
      <div className="hero-blob parallax" data-speed="0.08">
        <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <g transform="translate(300,300)">
            <path d="M120,-165C165,-121,199,-78,207,-28C215,22,198,76,162,122C126,168,71,205,11,217C-49,229,-99,216,-147,188C-195,160,-241,117,-250,63C-259,9,-231,-53,-192,-98C-153,-142,-104,-170,-53,-196C-2,-222,49,-246,99,-236C149,-226,96,-209,120,-165Z" fill="#0EA5A4"/>
          </g>
        </svg>
      </div>
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
        <div className="reveal-on-scroll">
          <h1 className="hero-heading font-extrabold mb-6">Hi, I'm <span className="sepia">Your Name</span></h1>
          <p className="text-lg muted mb-6 max-w-xl">I build full-stack applications with a focus on high-quality engineering, performance and maintainability. React, TypeScript and cloud-native deployments are my go-to tools.</p>
          <div className="flex gap-4">
            <a href="#projects" className="inline-block btn-solid px-5 py-3 rounded-md font-medium glow-effect">View Projects</a>
            <a href="#contact" className="inline-block btn-ghost px-5 py-3 rounded-md glow-effect">Contact</a>
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="profile-photo bg-black/20 flex items-center justify-center border border-white/6 reveal-on-scroll static-disturb" data-speed="0.06">
            <div className="w-full h-full flex items-center justify-center text-muted">Photo</div>
          </div>
        </div>
      </div>
    </section>
  );
}
