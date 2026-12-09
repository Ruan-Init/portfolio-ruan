"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InteractiveProfile from "@/components/InteractiveProfile";
import TechMatrix from "@/components/TechMatrix";
import Projects from "@/components/Projects";
import Journal from "@/components/Journal";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// Dynamic import for Three.js — no SSR
const ParticleBackground = dynamic(
  () => import("@/components/ParticleBackground"),
  { ssr: false },
);

export default function Home() {
  return (
    <main className="relative noise">
      <ParticleBackground />
      <Navbar />
      <Hero />
      <InteractiveProfile />
      <TechMatrix />
      <Projects />
      <Journal />
      <Contact />
      <Footer />
    </main>
  );
}
