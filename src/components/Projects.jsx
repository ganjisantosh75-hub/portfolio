import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden py-28"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[140px]" />
      <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="uppercase tracking-[8px] text-cyan-400 font-semibold">
            MY WORK
          </p>

          <h2 className="mt-5 text-5xl font-bold md:text-6xl">
            Featured Projects
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-slate-400 leading-8">
            These projects showcase my frontend development
            skills, responsive UI design and practical
            experience using React, Tailwind CSS,
            JavaScript and modern web technologies.
          </p>
        </motion.div>

        {/* Center Project */}
        <div className="mt-20 flex justify-center">
          <div className="w-full max-w-3xl">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}