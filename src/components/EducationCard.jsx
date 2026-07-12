import { FaCalendarAlt } from "react-icons/fa";

export default function EducationCard({ education }) {
  const Icon = education.icon;

  return (
    <div className="bg-[#11182F] border border-slate-700 rounded-2xl p-8 hover:border-cyan-400 hover:-translate-y-2 duration-300">

      <div className="flex items-center gap-5">

        <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center">

          <Icon className={`text-3xl ${education.color}`} />

        </div>

        <div>

          <h3 className="text-2xl font-bold text-white">
            {education.title}
          </h3>

          <p className={`${education.color} text-lg`}>
            {education.institute}
          </p>

        </div>

      </div>

      <div className="mt-6">

        <div className="flex items-center gap-3 text-slate-300">

          <FaCalendarAlt className="text-cyan-400" />

          <span>{education.year}</span>

        </div>

      </div>

      <p className="mt-6 text-slate-400 leading-7">
        {education.description}
      </p>

    </div>
  );
}