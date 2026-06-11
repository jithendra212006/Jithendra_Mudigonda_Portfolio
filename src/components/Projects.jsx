"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    n: "01",
    t: "AI Code Reviewer",
    d: "An AI that reviews your code and gives feedback. Because who needs human validation?",
    tag: "FULL STACK + AI",
    c: "bg-pink-500",
    fg: "text-white",
    r: -3,
    link: "https://codexa-ai.netlify.app/",
  },
  // {
  //   n: "02",
  //   t: "PIXEL CULT",
  //   d: "An e-commerce store that yells at you when you hover. 3x conversion.",
  //   tag: "SHOP/CHAOS",
  //   c: "bg-lime-400",
  //   fg: "text-black",
  //   r: 4,
  // },
  // {
  //   n: "03",
  //   t: "BUG MUSEUM",
  //   d: "Interactive gallery of historical software bugs. Don't ask why.",
  //   tag: "EDU/WEIRD",
  //   c: "bg-blue-500",
  //   fg: "text-white",
  //   r: -2,
  // },
  // {
  //   n: "04",
  //   t: "DOOMSCROLL OS",
  //   d: "A fake operating system you scroll forever. Won an internet.",
  //   tag: "EXPERIMENT",
  //   c: "bg-yellow-300",
  //   fg: "text-black",
  //   r: 3,
  // },
];

export default function Projects() {
  return (
    <section
      id="work"
      className="relative border-b-4 border-black bg-[#fff8e7] py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex items-end justify-between">
          <h2 className="text-7xl font-black leading-none md:text-9xl">
            THE
            <br />
            <span className="inline-block -rotate-1 border-4 border-black bg-pink-500 px-3 text-white shadow-[8px_8px_0px_#000]">
              WORK.
            </span>
          </h2>

          <div className="hidden rotate-3 font-mono text-sm md:block">
            ▼ scroll if you dare
          </div>
        </div>

        <div className="space-y-10">
          {projects.map((p, i) => (
            <motion.a
              key={p.n}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{
                opacity: 0,
                y: 80,
                rotate: p.r * 2,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                rotate: p.r,
              }}
              viewport={{
                once: true,
                margin: "-80px",
              }}
              transition={{
                type: "spring",
                stiffness: 90,
                damping: 14,
              }}
              whileHover={{
                rotate: 0,
                scale: 1.02,
                x: 8,
              }}
              className={`
                group
                relative
                grid
                items-center
                gap-6
                border-4
                border-black
                p-8
                shadow-[12px_12px_0px_#000]
                md:grid-cols-[100px_1fr_auto]
                ${p.c}
                ${p.fg}
                ${i % 2 ? "md:ml-12" : "md:mr-12"}
              `}
            >
              {/* Number */}
              <div
                className="text-7xl font-black text-transparent md:text-8xl"
                style={{
                  WebkitTextStroke: "3px currentColor",
                }}
              >
                {p.n}
              </div>

              {/* Content */}
              <div>
                <div className="inline-block border-4 border-black bg-black px-2 py-0.5 font-mono text-xs uppercase text-yellow-300">
                  {p.tag}
                </div>

                <h3 className="mt-2 text-4xl font-black leading-none md:text-6xl">
                  {p.t}
                </h3>

                <p className="mt-3 max-w-xl font-mono text-sm md:text-base">
                  {p.d}
                </p>
              </div>

              {/* Button */}
              <div className="flex items-center gap-2 border-4 border-black bg-white px-4 py-3 font-black uppercase text-black transition-transform group-hover:rotate-12">
                Open
                <ExternalLink className="h-4 w-4" />
              </div>

              {/* Corner Stamp */}
              <div className="absolute -left-4 -top-4 rotate-[-8deg] border-4 border-black bg-black px-2 py-1 font-mono text-[10px] font-bold uppercase text-lime-400">
                CASE STUDY
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
