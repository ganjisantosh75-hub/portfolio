import { motion } from "framer-motion";

export default function TimelineCard({ item, index }) {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: index % 2 === 0 ? -80 : 80,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
      }}
      viewport={{ once: true }}
      className="relative"
    >
      {/* Timeline Dot */}
      <div className="absolute left-1/2 top-12 hidden -translate-x-1/2 lg:flex z-20">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-slate-900 bg-cyan-500 shadow-[0_0_30px_rgba(6,182,212,0.7)]">
          <Icon className={`text-2xl ${item.color}`} />
        </div>
      </div>

      {/* Card */}
      <motion.div
        whileHover={{
          y: -10,
          scale: 1.02,
        }}
        className={`
          relative
          w-full
          lg:w-[46%]
          rounded-3xl
          border
          border-slate-700
          bg-white/5
          backdrop-blur-xl
          p-8
          transition-all
          duration-500
          hover:border-cyan-400
          hover:shadow-[0_0_40px_rgba(6,182,212,0.25)]
          ${
            index % 2 === 0
              ? "lg:mr-auto"
              : "lg:ml-auto"
          }
        `}
      >
        {/* Glow */}
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />

        {/* Mobile Icon */}
        <div
          className={`
            lg:hidden
            mb-6
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-2xl
            bg-slate-900
            text-3xl
            ${item.color}
          `}
        >
          <Icon />
        </div>

        {/* Year */}
        <span className="inline-block rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-semibold text-cyan-300">
          {item.year}
        </span>

        {/* Title */}
        <h3 className="mt-5 text-3xl font-bold">
          {item.title}
        </h3>

        {/* Company */}
        <p className="mt-2 text-cyan-400 font-medium">
          {item.company}
        </p>

        {/* Description */}
        <p className="mt-5 leading-8 text-slate-400">
          {item.description}
        </p>

        {/* Bottom Line */}
        <div className="mt-8 h-[2px] w-full bg-gradient-to-r from-cyan-500 to-transparent opacity-70"></div>
      </motion.div>
    </motion.div>
  );
}