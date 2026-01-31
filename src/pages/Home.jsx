import React from 'react';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import About from '../components/About';
import Resume from '../components/Resume';
import Gallery from '../components/Gallery';
import Reels from '../components/Reels';
import Press from '../components/Press';
import Contact from '../components/Contact';

export default function Home(){
  return (
    <>
      <Hero />
      <Projects />
      <Skills />
      <About />
      <Resume />
      <Gallery />
      <Reels />
      <Press />
      <Contact />
    </>
  );
}
