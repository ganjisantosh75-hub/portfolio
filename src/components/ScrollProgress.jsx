import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      style={{
        scaleX: scrollYProgress,
        transformOrigin: "0%",
      }}
      className="
      fixed
      top-0
      left-0
      right-0
      z-[9999]
      h-1
      bg-cyan-400
      shadow-[0_0_20px_rgba(6,182,212,0.9)]
      "
    />
  );
}