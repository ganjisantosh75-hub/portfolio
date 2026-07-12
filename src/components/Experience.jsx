import { motion } from "framer-motion";
import TimelineCard from "./TimelineCard";
import { experience } from "../data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-32 overflow-hidden"
    >
      {/* ================= Background Glow ================= */}

      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[130px]" />

      {/* ================= Container ================= */}

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="text-center"
        >

          <p className="uppercase tracking-[8px] text-cyan-400 font-semibold">

            MY JOURNEY

          </p>

          <h2 className="text-5xl md:text-6xl font-bold mt-5">

            Experience & Learning

          </h2>

          <p className="max-w-3xl mx-auto mt-8 leading-8 text-slate-400">

            My journey started with BCA and gradually
            moved towards Frontend Development,
            Real Client Projects and currently
            Full Stack MERN Development with AI.

          </p>

        </motion.div>

        {/* Timeline */}

        <div className="relative mt-24">

          {/* Center Line */}

          <div
            className="
            hidden
            lg:block
            absolute
            left-1/2
            top-0
            h-full
            w-1
            -translate-x-1/2
            rounded-full
            bg-gradient-to-b
            from-cyan-500
            via-sky-500
            to-blue-600
            "
          />

          {/* Cards */}

          <div className="space-y-20">

            {experience.map((item, index) => (

              <TimelineCard

                key={item.id}

                item={item}

                index={index}

              />

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}