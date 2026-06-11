"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function Nav() {
  const [warn, setWarn] = useState(true);

  return (
    <>
      <header className="sticky top-0 z-50 border-b-4 border-black bg-[#fff8e7]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <a
            href="#top"
            className="inline-block rotate-[-2deg] border-4 border-black bg-black px-3 py-1 text-xl font-black text-yellow-300"
          >
            J!T*
          </a>

          <nav className="flex items-center gap-2 text-sm font-black uppercase">
            {[
              {
                label: "About",
                href: "#about",
                color: "bg-pink-500 text-white",
              },
              {
                label: "Work",
                href: "#work",
                color: "bg-blue-500 text-white",
              },
              {
                label: "Contact",
                href: "#contact",
                color: "bg-lime-400 text-black",
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`border-4 border-black px-3 py-1 transition-all duration-200 hover:-translate-y-1 hover:-rotate-2 ${item.color}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {warn && (
          <motion.div
            initial={{
              y: 200,
              opacity: 0,
              rotate: 5,
            }}
            animate={{
              y: 0,
              opacity: 1,
              rotate: -2,
            }}
            exit={{
              y: 200,
              opacity: 0,
            }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 14,
              delay: 1.4,
            }}
            className="fixed bottom-6 right-6 z-[80] w-[300px] border-4 border-black bg-white shadow-[8px_8px_0px_#000]"
          >
            <div className="flex items-center justify-between border-b-4 border-black bg-yellow-300 px-3 py-2">
              <span className="font-mono text-xs font-bold">
                ⚠ system_alert.exe
              </span>

              <button
                onClick={() => setWarn(false)}
                className="border-2 border-black bg-pink-500 p-1"
              >
                <X size={14} />
              </button>
            </div>

            <div className="p-4">
              <p className="font-mono text-sm font-bold">FUN DETECTED</p>

              <p className="mt-2 text-xs opacity-70">
                your portfolio looks boring next to this. proceed?
              </p>

              <button
                onClick={() => setWarn(false)}
                className="mt-3 w-full border-4 border-black bg-lime-400 py-2 text-sm font-black uppercase"
              >
                Yes, obviously
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
