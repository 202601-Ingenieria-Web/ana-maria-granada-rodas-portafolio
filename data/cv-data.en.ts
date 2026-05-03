import type {
  ContactInfo,
  Education,
  ExtraSkill,
  Knowledge,
  Language,
  ProgrammingLanguage,
  Project,
  SocialLink,
} from "./cv-data";

export const personalInfo = {
  fullName: "Ana María Granada Rodas",
  shortName: "Ana M. Granada",
  title: "Systems Engineer",
  subtitle: "Student & Full-Stack Developer",
  residence: "Medellín, Colombia",
  freelance: "Available",
  address: "Cra 52b # 85a 59",
  email: "ana2002granada@gmail.com",
  avatar: "/profile/photo.png",
  shortBio:
    "Passionate about software development, building clean interfaces and solving real problems. I enjoy turning ideas into digital products with maintainable code and good design.",
  longBio:
    "Systems Engineering student at Universidad de Antioquia, with experience building full-stack web applications. I'm driven by continuous learning, teamwork, and projects that create impact. I've worked with modern stacks (React, Vue, Laravel) and enjoy exploring new tools to improve both user and developer experience.",
};

export const contactInfo: ContactInfo[] = [
  { label: "Age", value: ((new Date().getFullYear()) - 2002).toString() },
  { label: "Work Experience", value: ((new Date().getFullYear()) - 2022).toString() + " years" },
  { label: "Residence", value: "Medellín" },
  { label: "Freelance", value: "Available" },
  { label: "Address", value: "Cra 52b # 85a 59" },
];

export const languages: Language[] = [
  { name: "Spanish", level: 100 },
  { name: "English", level: 50 },
];

export const programmingLanguages: ProgrammingLanguage[] = [
  { name: "HTML", level: 95 },
  { name: "CSS", level: 92 },
  { name: "JavaScript", level: 90 },
  { name: "PHP", level: 92 },
  { name: "Laravel", level: 90 },
  { name: "Vue", level: 90 },
];

export const extraSkills: ExtraSkill[] = [
  { name: "Figma" },
  { name: "Git" },
  { name: "Technical writing" },
  { name: "Teamwork" },
];

export const knowledgeList: Knowledge[] = [
  {
    title: "Web Development",
    description:
      "Full-stack web app development, e-commerce and scalable dashboards, focused on performance, maintainability and user experience.",
    iconKey: "web",
  },
  {
    title: "UI / UX Design",
    description:
      "Clean, responsive and intuitive interface design aimed at improving navigation, usability and the end-user experience.",
    iconKey: "ui",
  },
  {
    title: "Financial Transaction Processing",
    description:
      "Management of banking transactional flows, ensuring concurrency, data integrity and secure integration with payment gateways.",
    iconKey: "transactions",
  },
  {
    title: "Background Tasks",
    description:
      "Implementation of jobs, queues and async workers to process background tasks efficiently, reliably and at scale.",
    iconKey: "workers",
  },
  {
    title: "Events & WebSockets",
    description:
      "Real-time, event-driven communication using WebSockets and broadcasting to build dynamic and interactive experiences.",
    iconKey: "events",
  },
  {
    title: "Databases",
    description:
      "Relational schema design, query optimization, migrations and efficient data management in scalable web applications.",
    iconKey: "database",
  },
];

export const educationList: Education[] = [
  {
    institution: "Universidad de Antioquia",
    degree: "Systems Engineering",
    period: "In progress",
    status: "Student",
    description:
      "Training in algorithms, software engineering, databases, networks and web development. Emphasis on best practices and system architecture.",
  },
  {
    institution: "Politécnico Jaime Isaza Cadavid",
    degree: "Technical Diploma in Software Development",
    period: "2018 - 2019",
    status: "Certified",
    description:
      "Training in support for IT processes, software development and maintenance. Skills in technical documentation, requirements coding, software testing, and queries and reports over databases.",
  },
];

export const projects: Project[] = [
  {
    title: "Factory Financial Management",
    shortDescription:
      "Platform to manage the financial operations of a factory.",
    longDescription:
      "System built to optimize a factory's financial control: income and expense tracking, reports, user management and admin modules. Includes transactional operations to guarantee accounting data consistency.",
    image: "/projects/finanzas.svg",
    repoUrl: "https://github.com/anagranada1/GestionFinancieraFabrica",
    stack: ["Java"],
  },
  {
    title: "Task Management",
    shortDescription:
      "To-do style application to organize a team's tasks.",
    longDescription:
      "Task management application that lets you create, assign and track activities. Built as a practice of the full development flow: backend with REST APIs, reactive frontend and state management.",
    image: "/projects/tareas.svg",
    repoUrl: "https://github.com/anagranada1/ep03-gestion-de-tareas",
    stack: ["TypeScript", "JavaScript", "CSS"],
  },
  {
    title: "Personal Portfolio",
    shortDescription:
      "This very CV: built with Next.js, Tailwind and atomic design.",
    longDescription:
      "CV built with Next.js 16 (App Router), TypeScript and TailwindCSS. Applies atomic design, reusable components, accessible modals and smooth animations. Deployed on Vercel.",
    image: "/projects/portfolio.svg",
    repoUrl: "https://github.com/202601-Ingenieria-Web/ana-maria-granada-rodas-portafolio",
    stack: ["Next.js", "TypeScript", "Tailwind", "React"],
  },
];

export const socialLinks: SocialLink[] = [
  { name: "github", url: "https://github.com/anagranada1" },
  {
    name: "linkedin",
    url: "https://www.linkedin.com/in/ana-maria-granada-rodas-945712244/",
  },
];
