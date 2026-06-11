"use client";

import { useEffect } from "react";

import Nav from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Cursor from "@/components/Cursor";

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-stone-100 text-black">
      <Cursor />
      <Nav />

      <Hero />

      <Marquee
        items={[
          "NO BORING DESIGN",
          "MOTION > MOCKUPS",
          "BORDER 4PX",
          "SHIP IT LOUD",
          "STAY WEIRD",
        ]}
      />
      <About />

      <Marquee
        items={[
          "AVAILABLE FOR CHAOS",
          "FREELANCE OPEN",
          "LET'S MAKE NOISE",
          "CTRL+Z THERAPY",
        ]}
        bg="bg-pink-500"
        color="text-black"
      />

      <Projects />
      <Contact />
    </div>
  );
}
