// Datos centralizados de la hoja de vida.
// Modificar este archivo permite actualizar el CV sin tocar componentes.

export type Language = { name: string; level: number };
export type ProgrammingLanguage = { name: string; level: number };
export type ExtraSkill = { name: string };
export type ContactInfo = { label: string; value: string };

export type Knowledge = {
  title: string;
  description: string;
  iconKey:
    | "web"
    | "ui"
    | "transactions"
    | "workers"
    | "events"
    | "database";
};

export type Education = {
  institution: string;
  degree: string;
  period: string;
  status: string;
  description: string;
};

export type Project = {
  title: string;
  shortDescription: string;
  longDescription: string;
  image: string;
  repoUrl?: string;
  liveUrl?: string;
  stack: string[];
};

export type SocialLink = {
  name: "github" | "linkedin" | "twitter" | "email" | "instagram";
  url: string;
};

export const personalInfo = {
  fullName: "Ana María Granada Rodas",
  shortName: "Ana M. Granada",
  title: "Ingeniera de Sistemas",
  subtitle: "Estudiante y Desarrolladora de software",
  residence: "Medellín, Colombia",
  freelance: "Disponible",
  address: "Cra 52b # 85a 59",
  email: "ana2002granada@gmail.com",
  avatar: "/profile/photo.png",
  shortBio:
    "Apasionada por el desarrollo de software, la creación de interfaces limpias y la solución de problemas reales. Disfruto convertir ideas en productos digitales con código mantenible y un buen diseño.",
  longBio:
    "Estudiante de Ingeniería de Sistemas en la Universidad de Antioquia, con experiencia construyendo aplicaciones web full-stack. Me motiva el aprendizaje continuo, el trabajo en equipo y los proyectos que generen impacto. He trabajado con stacks modernos (React, Vue, Laravel) y disfruto explorar nuevas herramientas para mejorar la experiencia tanto del usuario como del desarrollador.",
};

export const contactInfo: ContactInfo[] = [
  { label: "Edad", value: ((new Date().getFullYear()) - 2002).toString() },
  { label: "Años de experiencia", value: ((new Date().getFullYear()) - 2022).toString() + " años" },
  { label: "Residencia", value: "Medellín" },
  { label: "Freelance", value: "Disponible" },
  { label: "Dirección", value: "Cra 52b # 85a 59" },
];

export const languages: Language[] = [
  { name: "Español", level: 100 },
  { name: "Inglés", level: 50 },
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
  { name: "Documentación técnica" },
  { name: "Trabajo en equipo" },
];

export const knowledgeList: Knowledge[] = [
  {
    title: "Desarrollo Web",
    description: "Desarrollo de aplicaciones web full-stack, e-commerce y dashboards escalables, con enfoque en rendimiento, mantenibilidad y experiencia de usuario.",
    iconKey: "web",
  },
  {
    title: "Diseño UI / UX",
    description: "Diseño de interfaces limpias, responsivas e intuitivas, orientadas a mejorar la navegación, la usabilidad y la experiencia del usuario final.",
    iconKey: "ui",
  },
  {
    title: "Procesos Transaccionales Financieros",
    description:
      "Gestión de flujos transaccionales bancarios, asegurando concurrencia, integridad de datos e integración segura con pasarelas de pago.",
    iconKey: "transactions",
  },
  {
    title: "Tareas en Segundo Plano",
    description:
      "Implementación de jobs, queues y workers asíncronos para procesar tareas en segundo plano de forma eficiente, confiable y escalable.",
    iconKey: "workers",
  },
  {
    title: "Eventos y WebSockets",
    description:
      "Desarrollo de comunicación en tiempo real basada en eventos, WebSockets y broadcasting para crear experiencias dinámicas e interactivas.",
    iconKey: "events",
  },
  {
    title: "Bases de Datos",
    description: "Diseño de modelos relacionales, optimización de consultas, migraciones y gestión eficiente de datos en aplicaciones web escalables.",
    iconKey: "database",
  },
];

export const educationList: Education[] = [
  {
    institution: "Universidad de Antioquia",
    degree: "Ingeniería de Sistemas",
    period: "En curso",
    status: "Estudiante",
    description:
      "Formación en algoritmos, ingeniería de software, bases de datos, redes y desarrollo web. Énfasis en buenas prácticas y arquitectura de sistemas.",
  },
  {
    institution: "Politécnico Jaime Isaza Cadavid",
    degree: "Media Técnica en Desarrollo de Software",
    period: "2018 - 2019",
    status: "Certificada",
    description:
      "Formación en apoyo a procesos informáticos, desarrollo y mantenimiento de software. Competencias en documentación técnica, codificación de requerimientos, pruebas de software, generación de consultas y reportes en bases de datos.",
  }
];

export const projects: Project[] = [
  {
    title: "Gestión Financiera Fábrica",
    shortDescription:
      "Plataforma para administrar la gestión financiera de una fábrica.",
    longDescription:
      "Sistema construido para optimizar el control financiero de una fábrica: registro de ingresos y gastos, reportes, control de usuarios y módulos administrativos. Incluye operaciones transaccionales para garantizar consistencia de los datos contables.",
    image: "/projects/finanzas.svg",
    repoUrl: "https://github.com/anagranada1/GestionFinancieraFabrica",
    stack: ["Java"],
  },
  {
    title: "Gestión de Tareas",
    shortDescription:
      "Aplicación tipo to-do para organizar tareas de un equipo.",
    longDescription:
      "Aplicación de gestión de tareas que permite crear, asignar y dar seguimiento a actividades. Pensada como práctica del flujo completo de desarrollo: backend con APIs REST, frontend reactivo y manejo de estado.",
    image: "/projects/tareas.svg",
    repoUrl: "https://github.com/anagranada1/ep03-gestion-de-tareas",
    stack: ["TypeScript", "JavaScript", "CSS"],
  },
  {
    title: "Portafolio Personal",
    shortDescription:
      "Este mismo CV: hecho con Next.js, Tailwind y atomic design.",
    longDescription:
      "Hoja de vida construida con Next.js 16 (App Router), TypeScript y TailwindCSS. Aplica atomic design, componentes reutilizables, modales accesibles y animaciones suaves. Desplegada en Vercel.",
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
