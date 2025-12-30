export type Project = {
  id: string                // ID único do projeto
  title: string             // Título do projeto
  description: string       // Descrição curta
  fullDescription: string   // Descrição completa
  role: string              // Papel/função no projeto
  techStack: string[]       // Tecnologias usadas
  screenshots: string[]     // URLs das imagens/screenshots
  links: {                  // Links relacionados ao projeto
    live?: string           // Link para site ao vivo
    github?: string         // Link para repositório
    appStore?: string       // Link App Store
    testFlight?: string     // Link TestFlight
  }
  video?: string            // URL de vídeo (opcional)
  type: 'web' | 'ios' | 'react-native' // Tipo de projeto
}

// Tipo para experiência profissional
export type Experience = {
  id: string
  role: string
  company: string
  period: string            // Período trabalhado
  description: string[]     // Lista de responsabilidades/atividades
}

// Tipo para formação acadêmica
export type Education = {
  id: string
  degree: string            // Grau/curso
  institution: string       // Instituição
  year: string              // Ano de conclusão
}

// Função para gerar projetos de exemplo
const generateProjects = () => {
  const projects: Project[] = [

    // Projetos Web

    {
      id: 'web-1',
      title: 'Carol Maria, English School',
      type: 'web',
      description: 'Online English School.',
      fullDescription:
        'This project involved developing an online English school platform focused on conversation practice. I implemented responsive UI components, interactive lesson features, and integrated multimedia content to enhance user engagement. The project was built using React, TypeScript, and modern frontend best practices.',
      role: 'Frontend Developer',
      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts'],
      screenshots: [
        '/src/assets/img/projeto/web1.png',
        '/src/assets/img/projeto/web2.png',
        '/src/assets/img/projeto/web3.png',
        '/src/assets/img/projeto/web4.png',
        '/src/assets/img/projeto/web5.png',
      ],
      links: { live: 'https://www.acarolmaria.com/', github: 'https://github.com/elispethke/Carol-Maria' },
    },
    {
      id: 'web-2',
      title: 'Luxury Real Estate',
      type: 'web',
      description: 'A premium property listing platform with immersive visuals.',
      fullDescription:
        'Built a luxury real estate platform focusing on high-quality imagery and smooth transitions. Implemented advanced filtering and map integration.',
      role: 'Frontend Developer',
      techStack: ['Next.js', 'Framer Motion', 'Tailwind CSS'],
      screenshots: [
        'https://img.usecurling.com/p/1200/800?q=luxury%20house',
        'https://img.usecurling.com/p/1200/800?q=modern%20interior',
      ],
      links: { live: 'https://example.com', github: 'https://github.com' },
    },
    // Cria 8 projetos web adicionais de forma dinâmica
    ...Array.from({ length: 8 }).map((_, i) => ({
      id: `web-${i + 3}`,
      title: `Web Project ${i + 3}`,
      type: 'web' as const,
      description: `A sophisticated web application solving complex problem #${i + 3}.`,
      fullDescription:
        'Developed a scalable web solution with a focus on performance, accessibility, and user experience. Utilized modern frontend technologies to deliver a seamless interface.',
      role: 'Frontend Engineer',
      techStack: ['React', 'TypeScript', 'Tailwind CSS'],
      screenshots: [
        `https://img.usecurling.com/p/1200/800?q=web%20interface%20${i + 3}`,
        `https://img.usecurling.com/p/1200/800?q=ui%20design%20${i + 3}`,
      ],
      links: { live: 'https://example.com', github: 'https://github.com' },
    })),


    // Projetos iOS

    {
      id: 'ios-1',
      title: 'Mindful Moments',
      type: 'ios',
      description: 'A native iOS meditation app built with SwiftUI.',
      fullDescription:
        'Mindful Moments is a native iOS application designed to help users track their meditation habits. It leverages HealthKit integration to sync mindfulness minutes.',
      role: 'iOS Developer',
      techStack: ['Swift', 'SwiftUI', 'HealthKit'],
      screenshots: [
        'https://img.usecurling.com/p/600/1200?q=meditation%20app',
        'https://img.usecurling.com/p/600/1200?q=calm%20interface',
      ],
      links: { appStore: 'https://apple.com' },
    },
    // Cria 9 projetos iOS adicionais dinamicamente
    ...Array.from({ length: 9 }).map((_, i) => ({
      id: `ios-${i + 2}`,
      title: `iOS App ${i + 2}`,
      type: 'ios' as const,
      description: `Native iOS experience focused on productivity and ease of use.`,
      fullDescription:
        'Built entirely with Swift and SwiftUI, utilizing CoreData for local storage and implementing a custom design system consistent with iOS Human Interface Guidelines.',
      role: 'iOS Engineer',
      techStack: ['Swift', 'SwiftUI', 'CoreData'],
      screenshots: [
        `https://img.usecurling.com/p/600/1200?q=ios%20app%20${i + 2}`,
        `https://img.usecurling.com/p/600/1200?q=mobile%20screen%20${i + 2}`,
      ],
      links: { appStore: 'https://apple.com' },
    })),

    // Projetos React Native
    {
      id: 'rn-1',
      title: 'City Guide',
      type: 'react-native',
      description: 'Cross-platform travel guide for major cities.',
      fullDescription:
        'A cross-platform mobile application built with React Native and Expo. It features offline maps, curated lists of attractions, and user reviews.',
      role: 'Mobile Engineer',
      techStack: ['React Native', 'Expo', 'Redux'],
      screenshots: [
        'https://img.usecurling.com/p/600/1200?q=travel%20app',
        'https://img.usecurling.com/p/600/1200?q=city%20map',
      ],
      links: { testFlight: 'https://testflight.apple.com' },
    },
    // Cria 4 projetos React Native adicionais dinamicamente
    ...Array.from({ length: 4 }).map((_, i) => ({
      id: `rn-${i + 2}`,
      title: `RN App ${i + 2}`,
      type: 'react-native' as const,
      description: `Efficient cross-platform application for business management.`,
      fullDescription:
        'Leveraged React Native to deploy to both iOS and Android from a single codebase. Integrated complex animations using Reanimated and Gesture Handler.',
      role: 'React Native Dev',
      techStack: ['React Native', 'TypeScript', 'Reanimated'],
      screenshots: [
        `https://img.usecurling.com/p/600/1200?q=app%20interface%20${i + 2}`,
        `https://img.usecurling.com/p/600/1200?q=mobile%20ui%20${i + 2}`,
      ],
      links: { testFlight: 'https://testflight.apple.com' },
    })),
  ]
  return projects
}
// Conteúdo principal do portfólio

export const content = {
  // Seção Hero / Intro
  hero: {
    title: 'Elis Pethke',   // Nome
    subheading:
      'Frontend & Mobile Engineer — Front-end, iOS (Swift), React Native, Backend basics',
    cta: {
      projects: 'View Projects',  // Botão ver projetos
      resume: 'Download Resume',  // Botão baixar currículo
    },
  },
  // Seção de apresentação com vídeo
  presentation: {
    title: 'Introduction',
    videoUrl: 'https://www.youtube.com/embed/Ixp2a8EdvSM',
  },
  // Biografia resumida
  bio: `I am Elisângela Pethke, a Front-end developer passionate about creating modern, responsive, and engaging digital experiences...`,
  // Lista de projetos
  projects: generateProjects(),
  // Experiência profissional
  experience: [
    {
      id: 'exp-1',
      role: 'Senior Frontend Engineer',
      company: 'Tech Corp',
      period: '2022 - Present',
      description: [
        'Led the migration of legacy codebase to Next.js and TypeScript.',
        'Improved site performance by 40% through code splitting and image optimization.',
        'Mentored junior developers and established code quality standards.',
      ],
    },
    {
      id: 'exp-2',
      role: 'Mobile Developer',
      company: 'App Studio',
      period: '2020 - 2022',
      description: [
        'Developed and launched 3 native iOS apps using Swift and SwiftUI.',
        'Collaborated with designers to implement complex animations and transitions.',
        'Integrated RESTful APIs and implemented offline caching strategies.',
      ],
    },
  ] as Experience[],
  // Formação acadêmica
  education: [
    {
      id: 'edu-1',
      degree: 'B.S. Computer Science',
      institution: 'University of Technology',
      year: '2019',
    },
  ] as Education[],
  // Habilidades / Skills
  skills: {
    frontend: [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Redux',
      'HTML5',
      'CSS3',
    ],
    mobile: ['Swift', 'SwiftUI', 'React Native', 'Expo'],
    tools: ['Git', 'Figma', 'Jest', 'CI/CD', 'Agile'],
    languages: 'English (Fluent), Portuguese (Native), German (B1)',
  },
  // Seção de contato
  contact: {
    title: 'Get in Touch',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send Message',
    success: 'Message sent successfully!',
  },
}
