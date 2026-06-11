"use client";

import { motion } from "framer-motion";

export default function Sticker({
  children,
  className = "",
  rotate = -6,
  bg = "bg-pink-500",
}) {
  return (
    <motion.div
      initial={{
        scale: 0,
        rotate: rotate - 30,
      }}
      whileInView={{
        scale: 1,
        rotate,
      }}
      viewport={{ once: true }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 12,
      }}
      whileHover={{
        scale: 1.15,
        rotate: rotate + 8,
      }}
      className={`
        inline-block
        border-4
        border-black
        px-4
        py-2
        font-black
        uppercase
        shadow-[8px_8px_0px_#000]
        ${bg}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
