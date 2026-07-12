import { motion } from "framer-motion";

export default function SkillCard({ skill, index }) {
  const Icon = skill.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
      }}
      viewport={{ once: true }}
      whileHover={{
        y: -10,
        scale: 1.03,
      }}
      className="
      group
      relative
      overflow-hidden
      rounded-3xl
      border
      border-slate-700
      bg-white/5
      backdrop-blur-xl
      p-6
      transition-all
      duration-500
      hover:border-cyan-400
      hover:shadow-[0_0_30px_rgba(6,182,212,0.25)]
      "
    >
      {/* Background Glow */}
      <div
        className="
        absolute
        -right-10
        -top-10
        h-32
        w-32
        rounded-full
        bg-cyan-500/10
        blur-3xl
        transition-all
        duration-500
        group-hover:bg-cyan-500/20
        "
      />

      {/* Icon */}
      <motion.div
        whileHover={{
          rotate: 360,
        }}
        transition={{
          duration: 0.8,
        }}
        className={`
          mb-6
          inline-flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          bg-slate-900
          text-4xl
          ${skill.color}
        `}
      >
        <Icon />
      </motion.div>

      {/* Skill Name */}
      <h3 className="text-2xl font-bold text-white">
        {skill.title}
      </h3>

      {/* Description */}
      <p className="mt-3 text-sm leading-6 text-slate-400">
        {skill.description}
      </p>

      {/* Percentage */}
      <div className="mt-6 flex items-center justify-between">
        <span className="text-sm text-slate-300">
          Proficiency
        </span>

        <span className="font-bold text-cyan-400">
          {skill.percentage}%
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-800">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{
            width: `${skill.percentage}%`,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 1.4,
            delay: 0.3,
          }}
          className="
          h-full
          rounded-full
          bg-gradient-to-r
          from-cyan-500
          via-sky-400
          to-blue-500
          "
        />
      </div>

      {/* Bottom Line */}
      <div
        className="
        mt-6
        h-[2px]
        w-0
        bg-cyan-400
        transition-all
        duration-500
        group-hover:w-full
        "
      />
    </motion.div>
  );
}