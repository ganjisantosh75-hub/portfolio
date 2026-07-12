// export default function Skills(){

// return(

// <section id="skills" className="h-screen flex justify-center items-center">

// <h1 className="text-5xl">Skills Coming Soon...</h1>

// </section>

// )

// }

import { motion } from "framer-motion";
import SkillCard from "./SkillCard";
import { skills } from "../data/skills";
import {
  FaLaptopCode,
  FaCode,
  FaReact,
  FaRocket,
} from "react-icons/fa";

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-28 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="uppercase tracking-[8px] text-cyan-400 font-semibold">
            MY SKILLS
          </p>

          <h2 className="mt-4 text-5xl md:text-6xl font-bold">
            Technologies I Use
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-slate-400 leading-8">
            I enjoy building fast, modern and responsive web applications.
            I'm continuously learning new technologies and improving my
            frontend as well as full stack development skills.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-6 mt-16"
        >
          <StatCard
            icon={<FaLaptopCode />}
            value="11+"
            title="Technologies"
          />

          <StatCard
            icon={<FaCode />}
            value="1000+"
            title="Hours Coding"
          />

          <StatCard
            icon={<FaReact />}
            value="1+"
            title="Major Project"
          />

          <StatCard
            icon={<FaRocket />}
            value="2026"
            title="Career Goal"
          />
        </motion.div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-20">
          {skills.map((skill, index) => (
            <SkillCard
              key={skill.id}
              skill={skill}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===========================
      Stat Card Component
=========================== */

function StatCard({ icon, value, title }) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.03,
      }}
      className="
      rounded-3xl
      border
      border-slate-700
      bg-white/5
      backdrop-blur-xl
      p-8
      text-center
      hover:border-cyan-400
      transition
      duration-300
      "
    >
      <div className="text-4xl text-cyan-400 flex justify-center">
        {icon}
      </div>

      <h3 className="mt-5 text-4xl font-bold">
        {value}
      </h3>

      <p className="mt-2 text-slate-400">
        {title}
      </p>
    </motion.div>
  );
}