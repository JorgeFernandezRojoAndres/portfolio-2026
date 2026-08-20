import { ref, computed } from 'vue';

export type Locale = 'es' | 'en';

const currentLocale = ref<Locale>('es');

const messages = {
  es: {
    nav: {
      home: 'Inicio',
      projects: 'Proyectos',
      about: 'Sobre mí',
      contact: 'Contacto',
    },
    hero: {
      greeting: 'Hola, soy',
      name: 'Jorge Fernández',
      role: 'Desarrollador de Software',
      subtitle: 'Creo aplicaciones web y móviles con tecnologías modernas. Apasionado por la inteligencia artificial y las nuevas tecnologías.',
      viewProjects: 'Ver proyectos',
      contact: 'Contactar',
      available: 'Disponible para trabajar',
      scrollDown: 'Scroll',
      location: 'San Luis, Argentina',
    },
    projects: {
      title: 'Mis Proyectos',
      subtitle: 'Una selección de mis trabajos más recientes en desarrollo web, móvil e inteligencia artificial.',
      all: 'Todos',
      web: 'Web',
      mobile: 'Móvil',
      ai: 'IA',
      tool: 'Herramientas',
      game: 'Juegos',
      private: 'Privado',
      public: 'Público',
    },
    about: {
      title: '¿Quién soy?',
      text1: 'Soy un desarrollador de software apasionado por crear soluciones tecnológicas innovadoras. Con experiencia en desarrollo web, móvil e inteligencia artificial, me enfoco en construir aplicaciones que impacten positivamente en las personas.',
      text2: 'Mi stack principal incluye Java, JavaScript/TypeScript, Python y C#. Me encanta aprender nuevas tecnologías y enfrentar desafíos complejos.',
      projects: 'Proyectos',
      technologies: 'Tecnologías',
      experience: 'Años exp.',
      skills: 'Habilidades',
      tools: 'Herramientas',
    },
    github: {
      title: 'GitHub Stats',
      subtitle: 'Estadísticas en tiempo real de mis repositorios',
      viewProfile: 'Ver perfil →',
      repos: 'Repositorios',
      stars: 'Estrellas',
      forks: 'Forks',
      languages: 'Lenguajes',
      mainLanguages: 'Lenguajes Principales',
      reposThisYear: 'Repositorios este año',
      privateProjects: 'Proyectos privados',
      loading: 'Cargando estadísticas...',
    },
    contact: {
      title: '¿Trabajamos juntos?',
      text: 'Estoy siempre abierto a nuevas oportunidades y proyectos interesantes. Si tienes una idea o simplemente quieres charlar, ¡no dudes en contactarme!',
      name: 'Nombre',
      namePlaceholder: 'Tu nombre',
      email: 'Email',
      emailPlaceholder: 'tu@email.com',
      message: 'Mensaje',
      messagePlaceholder: 'Tu mensaje...',
      send: 'Enviar mensaje',
      thankYou: '¡Gracias por tu mensaje! Te responderé pronto.',
      emailAddress: 'jf_wolf_887@hotmail.com',
    },
    footer: {
      builtWith: 'Construido con',
      rights: 'Todos los derechos reservados.',
    },
    cv: {
      download: 'Descargar CV',
    },
  },
  en: {
    nav: {
      home: 'Home',
      projects: 'Projects',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      greeting: "Hi, I'm",
      name: 'Jorge Fernández',
      role: 'Software Developer',
      subtitle: 'I build web and mobile applications with modern technologies. Passionate about artificial intelligence and new technologies.',
      viewProjects: 'View projects',
      contact: 'Contact',
      available: 'Available for work',
      scrollDown: 'Scroll',
      location: 'San Luis, Argentina',
    },
    projects: {
      title: 'My Projects',
      subtitle: 'A selection of my recent work in web, mobile, and artificial intelligence development.',
      all: 'All',
      web: 'Web',
      mobile: 'Mobile',
      ai: 'AI',
      tool: 'Tools',
      game: 'Games',
      private: 'Private',
      public: 'Public',
    },
    about: {
      title: 'About Me',
      text1: "I'm a software developer passionate about creating innovative technological solutions. With experience in web, mobile, and AI development, I focus on building applications that positively impact people.",
      text2: "My main stack includes Java, JavaScript/TypeScript, Python, and C#. I love learning new technologies and tackling complex challenges.",
      projects: 'Projects',
      technologies: 'Technologies',
      experience: 'Years exp.',
      skills: 'Skills',
      tools: 'Tools',
    },
    github: {
      title: 'GitHub Stats',
      subtitle: 'Real-time statistics from my repositories',
      viewProfile: 'View profile →',
      repos: 'Repositories',
      stars: 'Stars',
      forks: 'Forks',
      languages: 'Languages',
      mainLanguages: 'Top Languages',
      reposThisYear: 'Repositories this year',
      privateProjects: 'Private projects',
      loading: 'Loading statistics...',
    },
    contact: {
      title: "Let's work together?",
      text: "I'm always open to new opportunities and interesting projects. If you have an idea or just want to chat, don't hesitate to reach out!",
      name: 'Name',
      namePlaceholder: 'Your name',
      email: 'Email',
      emailPlaceholder: 'your@email.com',
      message: 'Message',
      messagePlaceholder: 'Your message...',
      send: 'Send message',
      thankYou: 'Thank you for your message! I will reply soon.',
      emailAddress: 'jf_wolf_887@hotmail.com',
    },
    footer: {
      builtWith: 'Built with',
      rights: 'All rights reserved.',
    },
    cv: {
      download: 'Download CV',
    },
  },
};

export function useI18n() {
  const t = computed(() => {
    return messages[currentLocale.value];
  });

  const locale = computed({
    get: () => currentLocale.value,
    set: (value: Locale) => {
      currentLocale.value = value;
    },
  });

  const toggleLocale = () => {
    currentLocale.value = currentLocale.value === 'es' ? 'en' : 'es';
  };

  return {
    t,
    locale,
    toggleLocale,
  };
}
