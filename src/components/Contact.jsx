"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import Sticker from "./Sticker";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-black py-24 text-stone-100"
    >
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #fff 0 2px, transparent 2px 22px)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 text-center">
        <Sticker bg="bg-pink-500" rotate={-3} className="text-white">
          SAY HI →
        </Sticker>

        <h2 className="text-[18vw] font-black leading-[0.85] md:text-[12vw]">
          <span
            className="text-transparent"
            style={{
              WebkitTextStroke: "3px #fff8e7",
            }}
          >
            LET&apos;S
          </span>

          <br />

          <span className="inline-block -rotate-1 border-4 border-black bg-yellow-300 px-4 text-black shadow-[8px_8px_0px_#000]">
            MAKE NOISE.
          </span>
        </h2>

        <motion.a
          whileHover={{ scale: 1.05, rotate: -2 }}
          whileTap={{ scale: 0.95 }}
          href="https://mail.google.com/mail/?view=cm&fs=1&to=jithendra.mudigonda@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex flex-wrap items-center justify-center gap-3 border-4 border-black bg-lime-400 px-6 py-5 text-lg font-black text-black shadow-[8px_8px_0px_#000] md:text-2xl"
        >
          <Mail className="h-7 w-7 shrink-0" />
          <span className="break-all">jithendra.mudigonda@gmail.com</span>
        </motion.a>

        <div className="mt-10 flex justify-center gap-4">
          {[
            {
              Icon: FaGithub,
              name: "GH",
              color: "bg-yellow-300",
              href: "https://github.com/jithendra212006",
            },
            {
              Icon: SiLeetcode,
              name: "LC",
              color: "bg-orange-500",
              href: "https://leetcode.com/u/Jithendra21/",
            },
            {
              Icon: FaLinkedin,
              name: "IN",
              color: "bg-pink-500",
              href: "https://www.linkedin.com/in/jithendra-mudigonda-932397327?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
            },
          ].map(({ Icon, name, color, href }, i) => (
            <motion.a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{
                y: -8,
                rotate: i % 2 ? 8 : -8,
              }}
              className={`flex h-16 w-16 items-center justify-center border-4 border-black shadow-[8px_8px_0px_#000] ${color} text-black`}
            >
              <Icon className="h-7 w-7" />
            </motion.a>
          ))}
        </div>

        <p className="mt-16 font-mono text-xs opacity-60">© 2026 JITENDRA //</p>
      </div>
    </section>
  );
}
