import React from "react";

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-12">
      <div className="max-w-5xl mx-auto px-6 py-6 text-sm text-gray-600 flex items-center justify-between">
        <div>© {new Date().getFullYear()} Your Name</div>
        <div className="text-sm text-gray-500">Designed for software engineering portfolios</div>
      </div>
    </footer>
  );
}
