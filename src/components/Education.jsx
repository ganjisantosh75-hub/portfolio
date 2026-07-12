import { education } from "../data/education";
import EducationCard from "./EducationCard";

export default function Education() {
  return (
    <section
      id="education"
      className="py-24 bg-[#0B1023]"
    >
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-4">
          Education
        </h2>

        <div className="w-24 h-1 bg-cyan-400 mx-auto rounded-full mb-14"></div>

        <div className="grid md:grid-cols-2 gap-8">

          {education.map((item) => (
            <EducationCard
              key={item.id}
              education={item}
            />
          ))}

        </div>

      </div>
    </section>
  );
}