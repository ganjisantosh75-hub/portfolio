import {
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
} from "react-icons/si";

import profile from "../assets/profile.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">

        {/* Left Side */}
        <div className="flex flex-col justify-center">

          <p className="text-cyan-400 text-xl">
            Hello, I'm
          </p>

          <h1 className="text-6xl font-bold mt-3">
            Ganji Santosh
          </h1>

          <h2 className="text-3xl mt-6 font-semibold text-cyan-400">
            React Learner | MERN Learner | AI Enthusiast
          </h2>

          <p className="mt-8 text-slate-300 leading-8">
            {/* BCA 3rd Year Student passionate about
            building beautiful, responsive web
            applications using React, Tailwind CSS
            and modern technologies. */}
            BCA (3rd Year) Student | Full Stack MERN Developer 
            | React.js • Node.js • Express.js • MongoDB | 
            Building Real-World Web Applications
          </p>

          {/* Buttons */}

          <div className="mt-10 flex flex-wrap gap-5">

            {/* Hire Me */}

            <a
              href="#contact"
              className="rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-slate-900 transition duration-300 hover:scale-105 hover:bg-cyan-400 hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]"
            >
              Hire Me
            </a>

            {/* Download Resume */}

            <a
              href="/Santosh_Ganji_Resume.pdf"
              download
              className="flex items-center gap-3 rounded-xl border border-cyan-500 px-8 py-4 font-semibold text-cyan-400 transition duration-300 hover:bg-cyan-500 hover:text-slate-900 hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]"
            >
              <FaDownload />

              Download Resume
            </a>

          </div>

          {/* Social Icons */}

          <div className="mt-10 flex gap-5">

            <a
              href="https://github.com/ganjisantosh75-hub"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-700 bg-white/5 text-2xl transition duration-300 hover:scale-110 hover:border-cyan-400 hover:bg-cyan-500"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/santosh-ganji-b865a131b/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-700 bg-white/5 text-2xl transition duration-300 hover:scale-110 hover:border-cyan-400 hover:bg-cyan-500"
            >
              <FaLinkedin />
            </a>

          </div>
        </div>

        {/* Right Side */}

        <div className="relative flex items-center justify-center">

          {/* Outer Glow */}

          <div className="absolute h-[420px] w-[420px] rounded-full bg-cyan-500/20 blur-3xl"></div>

          {/* Animated Ring */}

          <div className="absolute h-[390px] w-[390px] animate-spin rounded-full border-2 border-dashed border-cyan-400/40 [animation-duration:18s]"></div>

          {/* Profile Circle */}

          <div className="relative z-10 flex h-[360px] w-[360px] items-center justify-center rounded-full border border-cyan-400/30 bg-slate-900 shadow-[0_0_60px_rgba(6,182,212,0.4)]">

            <img
              src={profile}
              alt="Ganji Santosh"
              className="h-[320px] w-[320px] rounded-full object-cover"
            />

          </div>

          {/* React */}

          <div className="absolute left-2 top-12 rounded-2xl bg-slate-900 px-4 py-3 shadow-lg border border-slate-700">

            <FaReact className="text-4xl text-cyan-400 animate-spin [animation-duration:8s]" />

          </div>

          {/* JS */}

          <div className="absolute right-2 top-20 rounded-2xl bg-slate-900 px-4 py-3 shadow-lg border border-slate-700">

            <SiJavascript className="text-4xl text-yellow-400" />

          </div>

          {/* Tailwind */}

          <div className="absolute bottom-14 left-6 rounded-2xl bg-slate-900 px-4 py-3 shadow-lg border border-slate-700">

            <SiTailwindcss className="text-4xl text-sky-400" />

          </div>

          {/* Node */}

          <div className="absolute bottom-10 right-6 rounded-2xl bg-slate-900 px-4 py-3 shadow-lg border border-slate-700">

            <FaNodeJs className="text-4xl text-green-500" />

          </div>

        </div>

      </div>
    </section>
  );
}