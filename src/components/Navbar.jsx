import React from "react";

export default function Navbar({ onEnrollClick }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="font-bold text-lg">Dog Training</h1>

        {/* TEMP: visible on all screens */}
        <div className="flex gap-8 text-sm font-medium">
          <button onClick={() => scrollTo("courses")}>Courses</button>
          <button onClick={() => scrollTo("levels")}>Levels</button>
          <button onClick={() => scrollTo("stats")}>Results</button>

          <button onClick={onEnrollClick}>Enroll</button>
        </div>
      </div>
    </nav>
  );
}
