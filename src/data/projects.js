import schoolImage from "../assets/school-project.png";
import portfolioImage from "../assets/portfolio-project.png";


export const projects = [
  {
    id: 1,
    title: "Kamalam Public School Website",
    description:
      "A fully responsive School Management Website developed using React.js and Tailwind CSS. It includes Admissions, Gallery, Contact, Academics, Responsive Navigation, Modern UI and smooth animations.",

    image: schoolImage,

    tech: [
      "React",
      "Tailwind CSS",
      "JavaScript",
      "Vite",
    ],

    github: "https://github.com/yourusername/kamalam-school",

    live: "#",

    featured: true,
  },

  {
    id: 2,
    title: "Personal Portfolio",

    description:
      "Modern animated developer portfolio with React, Tailwind CSS, Framer Motion and responsive design.",

    image: portfolioImage,

    tech: [
      "React",
      "Tailwind",
      "Framer Motion",
    ],

    github: "https://github.com/yourusername/portfolio",

    live: "#",

    featured: false,
  },
];