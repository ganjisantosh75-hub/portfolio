import { motion } from "framer-motion";
import { Link } from "react-scroll";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowUp,
  FaHeart,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-800 bg-[#050816]">

      {/* Background Glow */}

      <div className="absolute left-0 top-0 h-60 w-60 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="absolute right-0 bottom-0 h-60 w-60 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 lg:grid-cols-3">

          {/* ================= LEFT ================= */}

          <motion.div
            initial={{ opacity:0,y:40 }}
            whileInView={{ opacity:1,y:0 }}
            viewport={{ once:true }}
            transition={{ duration:.7 }}
          >

            <h2 className="text-3xl font-bold text-white">

              Santosh<span className="text-cyan-400">.</span>

            </h2>

            <p className="mt-6 leading-8 text-slate-400">

              Passionate React Developer and
              BCA 3rd Year Student from Surat,
              building modern, responsive and
              user-friendly web applications.

            </p>

          </motion.div>

          {/* ================= CENTER ================= */}

          <motion.div
            initial={{ opacity:0,y:40 }}
            whileInView={{ opacity:1,y:0 }}
            viewport={{ once:true }}
            transition={{ duration:.8 }}
          >

            <h3 className="text-2xl font-bold text-white">

              Quick Links

            </h3>

            <div className="mt-6 flex flex-col gap-4">

              {[
                "home",
                "about",
                "skills",
                "experience",
                "education",
                "projects",
                "contact",
              ].map((item) => (

                <Link
                  key={item}
                  to={item}
                  smooth={true}
                  duration={500}
                  className="cursor-pointer capitalize text-slate-400 transition hover:text-cyan-400"
                >
                  {item}
                </Link>

              ))}

            </div>

          </motion.div>

          {/* ================= RIGHT ================= */}

          <motion.div
            initial={{ opacity:0,y:40 }}
            whileInView={{ opacity:1,y:0 }}
            viewport={{ once:true }}
            transition={{ duration:.9 }}
          >

            <h3 className="text-2xl font-bold text-white">

              Connect With Me

            </h3>

            <p className="mt-6 text-slate-400">

              Let's connect and build something amazing.

            </p>

            <div className="mt-8 flex gap-5">

              <a
                href="#"
                className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-700 bg-white/5 text-2xl text-white transition hover:border-cyan-400 hover:bg-cyan-500"
              >
                <FaGithub />
              </a>

              <a
                href="#"
                className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-700 bg-white/5 text-2xl text-white transition hover:border-cyan-400 hover:bg-cyan-500"
              >
                <FaLinkedin />
              </a>

              <a
                href="#"
                className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-700 bg-white/5 text-2xl text-white transition hover:border-cyan-400 hover:bg-cyan-500"
              >
                <FaInstagram />
              </a>

            </div>

          </motion.div>

        </div>

        {/* Bottom */}

        <div className="mt-16 border-t border-slate-800 pt-8">

          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

            <p className="flex items-center gap-2 text-slate-400">

              © {new Date().getFullYear()} Santosh Ganji

              <FaHeart className="text-red-500" />

              Built with React & Tailwind CSS

            </p>

            <Link
              to="home"
              smooth={true}
              duration={500}
              className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-cyan-500 text-2xl text-slate-900 transition hover:scale-110 hover:bg-cyan-400"
            >
              <FaArrowUp />
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}