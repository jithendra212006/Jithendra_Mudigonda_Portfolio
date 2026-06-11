"use client";

import { motion } from "framer-motion";
import Sticker from "./Sticker";
import "@fontsource/caveat";

const skills = [
  { t: "REACT", c: "bg-blue-500 text-white", r: -6 },
  { t: "PYTHON", c: "bg-lime-400", r: 4 },
  { t: "FRAMER", c: "bg-pink-500 text-white", r: -3 },
  { t: "C++", c: "bg-yellow-300", r: 7 },
  { t: "TAILWIND", c: "bg-white", r: -8 },
  { t: "NODE", c: "bg-orange-500", r: 3 },
  { t: "MONGODB", c: "bg-stone-100", r: -4 },
  { t: "EXPRESS", c: "bg-pink-500 text-white", r: 6 },
  { t: "JAVASCRIPT", c: "bg-blue-500 text-white", r: -5 },
  { t: "GIT", c: "bg-lime-400", r: 5 },
];

const notes = [
  { t: "i love MARVEL", c: "bg-yellow-300", r: -5, x: "5%", y: "10%" },
  {
    t: "ctrl+z is my therapist",
    c: "bg-pink-500 text-white",
    r: 4,
    x: "70%",
    y: "8%",
  },
  { t: "border: 4px solid LIFE", c: "bg-white", r: -3, x: "8%", y: "70%" },
  { t: "shipping > perfect", c: "bg-lime-400", r: 6, x: "65%", y: "65%" },
  { t: "div go brrr", c: "bg-blue-500 text-white", r: -8, x: "40%", y: "50%" },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b-4 border-black bg-yellow-300 py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-7xl font-black leading-none md:text-9xl">
            ABOUT
            <br />
            <span className="text-transparent [-webkit-text-stroke:3px_black]">
              THE GUY.
            </span>
          </h2>

          <Sticker bg="bg-black" rotate={-4} className="text-yellow-300">
            DOSSIER #001
          </Sticker>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Speech Bubble */}
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              type: "spring",
              stiffness: 120,
            }}
            className="relative border-4 border-black bg-white p-8 shadow-[8px_8px_0px_#000]"
          >
            <p className="font-mono text-lg leading-relaxed">
              I&apos;m a creative developer who treats websites like
              <span className="bg-pink-500 px-1 text-white"> playgrounds</span>,
              not pamphlets. I make UIs that <em>flinch</em>, type that
              <span className="bg-lime-400 px-1"> screams</span>, and motion
              that has
              <span className="bg-blue-500 px-1 text-white"> opinions</span>.
            </p>

            <p
              className="mt-4 -rotate-2 text-3xl font-semibold"
              style={{ fontFamily: "Caveat" }}
            >
              — jithendra, probably yelling
            </p>

            <div className="absolute -bottom-6 left-12 h-0 w-0 border-l-[24px] border-r-[24px] border-t-[24px] border-l-transparent border-r-transparent border-t-black" />

            <div className="absolute -bottom-[18px] left-[52px] h-0 w-0 border-l-[18px] border-r-[18px] border-t-[18px] border-l-transparent border-r-transparent border-t-white" />
          </motion.div>

          {/* Notes Wall */}
          <div className="relative h-[420px] overflow-hidden border-4 border-black bg-stone-100 shadow-[8px_8px_0px_#000]">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(#0a0a0a22 1px, transparent 1px), linear-gradient(90deg, #0a0a0a22 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />

            {notes.map((n, i) => (
              <motion.div
                key={i}
                drag
                dragMomentum={false}
                style={{
                  left: n.x,
                  top: n.y,
                  rotate: n.r,
                  fontFamily: "Caveat",
                }}
                whileHover={{
                  scale: 1.08,
                  zIndex: 50,
                }}
                whileDrag={{
                  scale: 1.15,
                  zIndex: 60,
                  rotate: 0,
                }}
                className={`absolute max-w-[180px] cursor-grab border-4 border-black p-3 text-2xl shadow-[8px_8px_0px_#000] ${n.c}`}
              >
                {n.t}
              </motion.div>
            ))}

            <div className="absolute bottom-3 right-3 font-mono text-xs opacity-60">
              try dragging →
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h3 className="mb-6 text-4xl font-black">SKILL STAMPS:</h3>

          <div className="flex flex-wrap gap-4">
            {skills.map((s) => (
              <Sticker key={s.t} bg={s.c} rotate={s.r}>
                {s.t}
              </Sticker>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
