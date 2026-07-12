import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaJava,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiNodedotjs,
  SiGithub,
} from "react-icons/si";

export const skills = [
  {
    id: 1,
    title: "HTML5",
    icon: FaHtml5,
    color: "text-orange-500",
    percentage: 95,
    description:
      "Semantic HTML, Forms, Accessibility, SEO Friendly Structure",
  },
  {
    id: 2,
    title: "CSS3",
    icon: FaCss3Alt,
    color: "text-blue-500",
    percentage: 92,
    description:
      "Flexbox, Grid, Animation, Responsive Design",
  },
  {
    id: 3,
    title: "JavaScript",
    icon: FaJs,
    color: "text-yellow-400",
    percentage: 85,
    description:
      "ES6+, DOM, Async Await, Fetch API",
  },
  {
    id: 4,
    title: "React",
    icon: FaReact,
    color: "text-cyan-400",
    percentage: 88,
    description:
      "Hooks, Components, Routing, State Management",
  },
  {
    id: 5,
    title: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "text-sky-400",
    percentage: 90,
    description:
      "Responsive UI, Utility First CSS",
  },
  {
    id: 6,
    title: "Java",
    icon: FaJava,
    color: "text-red-500",
    percentage: 75,
    description:
      "OOP, Collections, Basic DSA",
  },
  {
    id: 7,
    title: "Git",
    icon: FaGitAlt,
    color: "text-orange-600",
    percentage: 80,
    description:
      "Version Control & Collaboration",
  },
  {
    id: 8,
    title: "GitHub",
    icon: SiGithub,
    color: "text-white",
    percentage: 82,
    description:
      "Repositories, Branches, Deployment",
  },
  {
    id: 9,
    title: "Node.js",
    icon: SiNodedotjs,
    color: "text-green-500",
    percentage: 60,
    description:
      "Currently Learning",
  },
  {
    id: 10,
    title: "Express",
    icon: SiExpress,
    color: "text-gray-300",
    percentage: 58,
    description:
      "Currently Learning",
  },
  {
    id: 11,
    title: "MongoDB",
    icon: SiMongodb,
    color: "text-green-400",
    percentage: 55,
    description:
      "Currently Learning",
  },
];