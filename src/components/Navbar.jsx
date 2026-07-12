import { HiMenuAlt3 } from "react-icons/hi";

const nav = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Education",
  "Contact",
];

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-slate-900/60 backdrop-blur-md border-b border-slate-700">

      <div className="max-w-7xl mx-auto flex justify-between items-center h-20 px-6">

        <h1 className="text-3xl font-bold">

          <span className="text-cyan-400">Santosh</span>

        </h1>

        <ul className="hidden md:flex gap-10">

          {nav.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="hover:text-cyan-400 duration-300"
              >
                {item}
              </a>
            </li>
          ))}

        </ul>

        <HiMenuAlt3 className="text-3xl md:hidden" />

      </div>

    </nav>
  );
}