import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Courses from "./components/Courses";
import TrainingLevels from "./components/TrainingLevels";
import Stats from "./components/Stats";
import CTA from "./components/CTA";
import EnrollPanel from "./components/EnrollPanel";

export default function App() {
  const [enrollOpen, setEnrollOpen] = React.useState(false);

  return (
    <>
      <Navbar onEnrollClick={() => setEnrollOpen(true)} />

      <Hero />
      <Courses />
      <TrainingLevels />
      <Stats />
      <CTA />

      <EnrollPanel
        open={enrollOpen}
        onClose={() => setEnrollOpen(false)}
      />
    </>
  );
}
