import * as es from "./cv-data";
import * as en from "./cv-data.en";

export type Locale = "es" | "en";

type PersonalInfo = {
  fullName: string;
  shortName: string;
  title: string;
  subtitle: string;
  age?: number;
  residence: string;
  freelance: string;
  address: string;
  email: string;
  avatar: string;
  shortBio: string;
  longBio: string;
};

export type CvDataset = {
  personalInfo: PersonalInfo;
  contactInfo: typeof es.contactInfo;
  languages: typeof es.languages;
  programmingLanguages: typeof es.programmingLanguages;
  extraSkills: typeof es.extraSkills;
  knowledgeList: typeof es.knowledgeList;
  educationList: typeof es.educationList;
  projects: typeof es.projects;
  socialLinks: typeof es.socialLinks;
};

const datasets: Record<Locale, CvDataset> = {
  es: {
    personalInfo: es.personalInfo,
    contactInfo: es.contactInfo,
    languages: es.languages,
    programmingLanguages: es.programmingLanguages,
    extraSkills: es.extraSkills,
    knowledgeList: es.knowledgeList,
    educationList: es.educationList,
    projects: es.projects,
    socialLinks: es.socialLinks,
  },
  en: {
    personalInfo: en.personalInfo,
    contactInfo: en.contactInfo,
    languages: en.languages,
    programmingLanguages: en.programmingLanguages,
    extraSkills: en.extraSkills,
    knowledgeList: en.knowledgeList,
    educationList: en.educationList,
    projects: en.projects,
    socialLinks: en.socialLinks,
  },
};

// Diccionario de strings de UI (textos que no viven en cv-data).
export type Dictionary = {
  sidebar: { languages: string; programming: string; extraSkills: string };
  profile: {
    greeting: string;
    cta: string;
    modalTitle: string;
    coffeeTitle: string;
    coffeeBody: string;
    labelEmail: string;
    labelLocation: string;
    labelAvailability: string;
    labelLanguages: string;
    availabilityValue: string;
    languagesValue: string;
    quote: string;
    sendEmail: string;
    photoAlt: string;
  };
  knowledge: { title: string; subtitle: string };
  education: { title: string; subtitle: string };
  portfolio: {
    title: string;
    subtitle: string;
    readMore: string;
    stack: string;
    viewCode: string;
    viewDemo: string;
    prev: string;
    next: string;
  };
  modal: { close: string; closeDialog: string };
  footer: { madeWith: string; rights: string };
  socialMenu: { ariaLabel: string; title: string; email: string };
  locale: { switchTo: string; label: string };
};

const dictionaries: Record<Locale, Dictionary> = {
  es: {
    sidebar: {
      languages: "Idiomas",
      programming: "Lenguajes de Programación",
      extraSkills: "Habilidades Extra",
    },
    profile: {
      greeting: "Hola, soy",
      cta: "Contrátame",
      modalTitle: "¡Hablemos de tu proyecto!",
      coffeeTitle: "¿Un café virtual?",
      coffeeBody:
        "Cuéntame qué tienes en mente y armemos algo increíble juntos. Respondo en menos de 24 horas.",
      labelEmail: "Email",
      labelLocation: "Ubicación",
      labelAvailability: "Disponibilidad",
      labelLanguages: "Idiomas",
      availabilityValue: "Freelance / Tiempo completo",
      languagesValue: "Español · Inglés",
      quote:
        "“La mejor forma de predecir el futuro es construirlo.” — Alan Kay",
      sendEmail: "Enviar email",
      photoAlt: "Foto de",
    },
    knowledge: {
      title: "Mis Conocimientos",
      subtitle:
        "Áreas en las que me especializo y donde combino diseño, lógica y experiencia de usuario.",
    },
    education: {
      title: "Educación",
      subtitle:
        "Formación académica y certificaciones que respaldan mi camino en el desarrollo de software.",
    },
    portfolio: {
      title: "Portafolio",
      subtitle:
        "Una selección de proyectos en los que he trabajado. Desliza para verlos todos.",
      readMore: "Saber más",
      stack: "Stack utilizado",
      viewCode: "Ver código",
      viewDemo: "Ver demo",
      prev: "Anterior",
      next: "Siguiente",
    },
    modal: {
      close: "Cerrar",
      closeDialog: "Cerrar diálogo",
    },
    footer: {
      madeWith: "Hecho con Next.js, TypeScript y Tailwind.",
      rights: "Todos los derechos reservados.",
    },
    socialMenu: {
      ariaLabel: "Redes sociales",
      title: "Links",
      email: "Correo electrónico",
    },
    locale: {
      switchTo: "Cambiar a inglés",
      label: "ES",
    },
  },
  en: {
    sidebar: {
      languages: "Languages",
      programming: "Programming Languages",
      extraSkills: "Extra Skills",
    },
    profile: {
      greeting: "Hi, I'm",
      cta: "Hire me",
      modalTitle: "Let's talk about your project!",
      coffeeTitle: "A virtual coffee?",
      coffeeBody:
        "Tell me what you have in mind and let's build something amazing together. I reply in under 24 hours.",
      labelEmail: "Email",
      labelLocation: "Location",
      labelAvailability: "Availability",
      labelLanguages: "Languages",
      availabilityValue: "Freelance / Full-time",
      languagesValue: "Spanish · English",
      quote:
        "“The best way to predict the future is to invent it.” — Alan Kay",
      sendEmail: "Send email",
      photoAlt: "Photo of",
    },
    knowledge: {
      title: "My Skills",
      subtitle:
        "Areas where I specialize, blending design, logic and user experience.",
    },
    education: {
      title: "Education",
      subtitle:
        "Academic background and certifications that support my path in software development.",
    },
    portfolio: {
      title: "Portfolio",
      subtitle:
        "A selection of projects I've worked on. Scroll to see them all.",
      readMore: "Read more",
      stack: "Stack used",
      viewCode: "View code",
      viewDemo: "View demo",
      prev: "Previous",
      next: "Next",
    },
    modal: {
      close: "Close",
      closeDialog: "Close dialog",
    },
    footer: {
      madeWith: "Built with Next.js, TypeScript and Tailwind.",
      rights: "All rights reserved.",
    },
    socialMenu: {
      ariaLabel: "Social links",
      title: "Links",
      email: "Email",
    },
    locale: {
      switchTo: "Switch to Spanish",
      label: "EN",
    },
  },
};

export function getCvDataset(locale: Locale): CvDataset {
  return datasets[locale];
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export const SUPPORTED_LOCALES: readonly Locale[] = ["es", "en"];
