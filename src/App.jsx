import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ProjectDetail from "./pages/ProjectDetail";
import { initScrollEffects } from './utils/scrollEffects';

export default function App() {
  useEffect(() => {
    initScrollEffects();
  }, []);

  return (
    <Router>
      <div className="min-h-screen text-white">
        <Navbar />
        <div className="grain" />
        <main className="max-w-5xl mx-auto px-6 py-12">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
