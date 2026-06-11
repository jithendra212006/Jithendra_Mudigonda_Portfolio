"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Sticker from "./Sticker";
import { ArrowDown, Sparkles, Zap, Skull, FileDown } from "lucide-react";

export default function Hero() {
  const root = useRef(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rx = useSpring(useTransform(my, [-200, 200], [8, -8]), {
    stiffness: 120,
    damping: 12,
  });

  const ry = useSpring(useTransform(mx, [-200, 200], [-8, 8]), {
    stiffness: 120,
    damping: 12,
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".slam", {
        y: -200,
        opacity: 0,
        rotate: -20,
        scale: 2,
        duration: 0.8,
        ease: "back.out(3)",
        stagger: 0.15,
      });

      gsap.from(".pop", {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        ease: "elastic.out(1,0.5)",
        stagger: 0.1,
        delay: 0.4,
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <style jsx global>{`
        @keyframes blink {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0;
          }
        }

        .animate-blink {
          animation: blink 1s step-end infinite;
        }
      `}</style>

      <section
        ref={root}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();

          mx.set(e.clientX - r.left - r.width / 2);

          my.set(e.clientY - r.top - r.height / 2);
        }}
        className="relative overflow-hidden border-b-4 border-black bg-[#fff8e7]"
      >
        {/* Dot Grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(#0a0a0a 1.5px, transparent 1.5px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Floating Stickers */}

        <motion.div
          className="pop absolute left-[6%] top-[18%]"
          style={{
            rotateX: rx,
            rotateY: ry,
          }}
        >
          <Sticker bg="bg-lime-400" rotate={-12}>
            404 BORING NOT FOUND
          </Sticker>
        </motion.div>

        <motion.div
          className="pop absolute right-[5%] top-[22%]"
          style={{
            rotateX: rx,
            rotateY: ry,
          }}
        >
          <Sticker bg="bg-blue-500" rotate={9} className="text-white">
            ★ HOT ★
          </Sticker>
        </motion.div>

        <motion.div
          className="pop absolute bottom-[18%] left-[10%]"
          style={{
            rotateX: rx,
            rotateY: ry,
          }}
        ></motion.div>

        <motion.div
          className="pop absolute bottom-[24%] right-[8%]"
          style={{
            rotateX: rx,
            rotateY: ry,
          }}
        >
          <Sticker bg="bg-yellow-300" rotate={6}>
            <span className="flex items-center gap-2">
              <Skull className="h-5 w-5" />
              NO BOOTSTRAP
            </span>
          </Sticker>
        </motion.div>

        {/* Fake Window */}

        <motion.div
          drag
          dragMomentum={false}
          whileDrag={{
            scale: 1.04,
            rotate: 1,
          }}
          className="pop absolute right-6 top-6 z-10 hidden w-72 border-4 border-black bg-white shadow-[12px_12px_0px_#000] md:block"
        >
          <div className="flex items-center justify-between border-b-4 border-black bg-pink-500 px-3 py-1">
            <div className="flex gap-1">
              <span className="h-3 w-3 border-2 border-black bg-yellow-300" />
              <span className="h-3 w-3 border-2 border-black bg-lime-400" />
              <span className="h-3 w-3 border-2 border-black bg-blue-500" />
            </div>

            <span className="font-mono text-xs font-bold">SYSTEM.exe</span>
          </div>

          <div className="space-y-1 p-3 font-mono text-xs">
            <p>&gt; booting chaos.engine ✓</p>

            <p>
              &gt; loading creativity...
              <span className="animate-blink">█</span>
            </p>

            <p className="text-pink-500">! WARNING: too cool</p>
          </div>
        </motion.div>

        {/* Main Content */}

        <div className="relative z-10 mx-auto max-w-7xl px-6 pb-40 pt-32 md:pt-44">
          <div className="slam mb-6 inline-block -rotate-2">
            <Sticker bg="bg-pink-500" rotate={-2} className="text-white">
              <span className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                EST. CHAOS 2026
              </span>
            </Sticker>
          </div>

          <h1 className="font-black leading-[0.85] tracking-tight">
            <span className="slam block text-[18vw] md:text-[12vw]">
              HEY
              <span className="ml-2 inline-block h-[0.18em] w-[0.18em] bg-black"></span>
            </span>

            <span className="slam block text-[18vw] md:text-[12vw]">
              I&apos;M{" "}
              <span className="inline-block -rotate-2 border-4 border-black bg-yellow-300 px-4 shadow-[8px_8px_0px_#000]">
                JITHENDRA
              </span>
              <span className="ml-2 inline-block h-[0.18em] w-[0.18em] bg-black"></span>
            </span>

            <span className="slam block -mt-2 text-[14vw] text-transparent md:text-[9vw] [-webkit-text-stroke:3px_black]">
              CHAOS DEV.
            </span>
          </h1>

          <div className="slam mt-8 max-w-2xl">
            <p className="border-4 border-black bg-white p-4 font-mono text-base shadow-[8px_8px_0px_#000] md:text-lg">
              <span className="bg-lime-400 px-1">
                I build INSANE web experiences.
              </span>{" "}
              Not your average developer. Expect things to bounce, scream, tilt,
              glitch and occasionally{" "}
              <span className="line-through">behave</span>.
            </p>
          </div>

          <div className="slam mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#work"
              className="group inline-flex items-center gap-3 border-4 border-black bg-blue-500 px-6 py-4 text-lg font-black uppercase text-white shadow-[8px_8px_0px_#000] transition-transform hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[14px_14px_0px_#000]"
            >
              See the chaos
              <ArrowDown className="h-5 w-5 transition-transform group-hover:translate-y-1" />
            </a>

            <a
              href="#about"
              className="border-4 border-black bg-stone-100 px-6 py-4 text-lg font-black uppercase transition-transform hover:rotate-2 hover:bg-yellow-300"
            >
              Who am I?
            </a>

            {/* Resume Button */}
            <motion.a
              href="/resume.pdf"
              download="Jithendra_Mudigonda_Resume.pdf"
              initial={{ rotate: -3 }}
              whileHover={{
                rotate: 0,
                y: -6,
                scale: 1.04,
              }}
              whileTap={{
                scale: 0.95,
                rotate: 2,
              }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 14,
              }}
              className="group relative inline-block"
            >
              {/* Folder Tab */}
              <div className="ml-3 inline-block border-4 border-black bg-orange-500 px-4 py-1 font-mono text-[11px] font-black uppercase tracking-widest text-black">
                ▸ file_001.pdf
              </div>

              {/* Folder Body */}
              <div className="relative -mt-1 flex items-center gap-3 border-4 border-black bg-[#fff8e7] px-6 py-4 shadow-[8px_8px_0px_#000]">
                <div
                  className="pointer-events-none absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg,#0a0a0a 0 1px,transparent 1px 5px)",
                  }}
                />

                <FileDown className="relative h-7 w-7 transition-transform group-hover:-rotate-12" />

                <div className="relative leading-tight">
                  <div className="text-2xl font-black uppercase">My Resume</div>

                  <div className="font-mono text-[10px] uppercase opacity-70">
                    pdf · 1 page · 100% chaos
                  </div>
                </div>

                {/* Rotating Stamp */}
                <div className="relative ml-2 hidden h-14 w-14 sm:block">
                  <svg
                    viewBox="0 0 100 100"
                    className="absolute inset-0 animate-[spin_8s_linear_infinite]"
                  >
                    <defs>
                      <path
                        id="circ"
                        d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
                      />
                    </defs>

                    <text
                      fontSize="13"
                      fontWeight="900"
                      fill="#0a0a0a"
                      fontFamily="monospace"
                    >
                      <textPath href="#circ">
                        ★ DOWNLOAD ME ★ DOWNLOAD ME
                      </textPath>
                    </text>
                  </svg>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-6 w-6 rotate-12 border-4 border-black bg-pink-500" />
                  </div>
                </div>

                {/* Perforated Edge */}
                <div
                  className="absolute -bottom-[6px] left-0 right-0 h-[6px]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle,#fff8e7 3px,transparent 3.5px)",
                    backgroundSize: "12px 12px",
                    backgroundPosition: "0 -3px",
                  }}
                />
              </div>
            </motion.a>
          </div>
        </div>
      </section>
    </>
  );
}
