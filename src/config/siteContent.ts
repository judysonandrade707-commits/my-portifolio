import profileImage from '../assets/foto-perfil.jpeg'
import curriculumPdf from '../assets/currículo.pdf'
import gliomaImage from '../assets/glioma.png'
import sistemaCursosImage from '../assets/sistema-cursos.png'
import celebraImage from '../assets/celebra.png'
import resumeEnglishPdf from '../assets/Resume - English.pdf'
import cozinhaLoboImage from '../assets/cozinhalobo.png'


export const SITE_OWNER_NAME = 'Judyson Justino'


export const SOCIAL_LINKS = {
  github: 'https://github.com/Judysonandrade',
  linkedIn: 'https://www.linkedin.com/in/judyson-justino-82978a379/',
} as const


export const PROFILE = {
  image: profileImage,
  name: SITE_OWNER_NAME,
} as const


export const RESUMES = {
  pt: {
    file: curriculumPdf,
    downloadName: 'Currículo-Judyson Justino.pdf',
  },

  en: {
    file: resumeEnglishPdf,
    downloadName: 'Resume-Judyson Justino.pdf',
  },
} as const


type LocalizedText = {
  pt: string
  en: string
}


type LocalizedList = {
  pt: string[]
  en: string[]
}


export type ProjectCard = {
  title: LocalizedText
  description: LocalizedText
  kind: LocalizedText
  technologies: LocalizedText
  fileName: string
  role: LocalizedText
  highlights: LocalizedList
  figmaUrl?: string
  githubUrl?: string
  githubUrl2?: string
  liveUrl?: string
  color: string
  img: string
}


export const PROJECT_CARDS: ProjectCard[] = [

  // =========================================================
  // COZINHA LOBO
  // =========================================================
  {
    title: {
      pt: 'Cozinha Lobo',
      en: 'Cozinha Lobo',
    },

    description: {
      pt: 'Sistema web desenvolvido para gerenciamento e apresentação dos serviços da Cozinha Lobo.',
      en: 'Web platform developed for managing and presenting Cozinha Lobo services.',
    },

    kind: {
      pt: 'Aplicação Web',
      en: 'Web Application',
    },

    img: cozinhaLoboImage,

    technologies: {
      pt: 'Python, Django, JavaScript, HTML e CSS',
      en: 'Python, Django, JavaScript, HTML and CSS',
    },

    fileName: 'cozinha-lobo.tsx',

    role: {
      pt: 'Desenvolvimento Full Stack',
      en: 'Full Stack Development',
    },

    highlights: {
      pt: [
        'Desenvolvimento completo da aplicação web.',
        'Backend desenvolvido utilizando Django.',
        'Integração entre frontend e backend.',
        'Deploy realizado em ambiente de produção.',
      ],

      en: [
        'Full web application development.',
        'Backend developed using Django.',
        'Frontend and backend integration.',
        'Production deployment.',
      ],
    },

    githubUrl: 'https://github.com/Judysonandrade/projeto-livraria',

    liveUrl: 'https://projeto-livraria-murex.vercel.app/',

    color: '#1e1e2e',
  },


  // =========================================================
  // LOW-GRADE GLIOMA
  // =========================================================
  {
    title: {
      pt: 'Análise de Dados de Low-Grade Glioma',
      en: 'Low-Grade Glioma Data Analysis',
    },

    description: {
      pt: 'Análise exploratória e agrupamento de perfis clínicos de pacientes com Low-Grade Glioma utilizando dados do TCGA-LGG.',
      en: 'Exploratory analysis and clustering of clinical profiles of patients with Low-Grade Glioma using TCGA-LGG data.',
    },

    kind: {
      pt: 'Ciência de Dados e Bioinformática',
      en: 'Data Science and Bioinformatics',
    },

    img: gliomaImage,

    technologies: {
      pt: 'R, Análise de Dados, Bioinformática',
      en: 'R, Data Analysis, Bioinformatics',
    },

    fileName: 'low-grade-glioma-analysis.R',

    role: {
      pt: 'Análise Exploratória de Dados',
      en: 'Exploratory Data Analysis',
    },

    highlights: {
      pt: [
        'Análise exploratória de dados clínicos do TCGA-LGG.',
        'Agrupamento de perfis clínicos de pacientes.',
        'Investigação de possíveis relações entre os grupos identificados e a sobrevivência dos pacientes.',
        'Aplicação de técnicas de análise de dados em um contexto de bioinformática.',
      ],

      en: [
        'Exploratory analysis of TCGA-LGG clinical data.',
        'Clustering of patient clinical profiles.',
        'Investigation of possible relationships between identified groups and patient survival.',
        'Application of data analysis techniques in a bioinformatics context.',
      ],
    },

    githubUrl: 'https://github.com/Judysonandrade/AN-LISE-EXPLORAT-RIA-DE-DADOS-DE-LOW-GRADE-GLIOMA.git',

    githubUrl2: 'https://github.com/Judysonandrade/Agrupamento---ANALISE-EXPLORATORIA-DE-DADOS-DE-LOW-GRADE-GLIOMA.git',

    color: '#111827',
  },


  // =========================================================
  // SISTEMA DE CURSOS
  // =========================================================
  {
    title: {
      pt: 'Sistema de Cursos',
      en: 'Course Management System',
    },

    description: {
      pt: 'Sistema web desenvolvido para gerenciamento de cursos, alunos e matrículas, com dashboard para acompanhamento das principais informações da plataforma.',
      en: 'Web application developed for managing courses, students and enrollments, featuring a dashboard for monitoring key platform information.',
    },

    kind: {
      pt: 'Aplicação Web',
      en: 'Web Application',
    },

    img: sistemaCursosImage,

    technologies: {
      pt: 'Python, Django, PostgreSQL, Django REST Framework, Docker',
      en: 'Python, Django, PostgreSQL, Django REST Framework, Docker',
    },

    fileName: 'sistema-cursos.py',

    role: {
      pt: 'Desenvolvimento Full Stack',
      en: 'Full Stack Development',
    },

    highlights: {
      pt: [
        'Desenvolvimento de uma aplicação web completa utilizando Django.',
        'Implementação do gerenciamento de cursos, alunos e matrículas.',
        'Criação de dashboard para acompanhamento das informações da plataforma.',
        'Integração da aplicação com banco de dados PostgreSQL.',
        'Utilização de Docker para configuração do ambiente de desenvolvimento.',
        'Deploy da aplicação em ambiente de produção utilizando Vercel e PostgreSQL hospedado no Neon.',
      ],

      en: [
        'Development of a complete web application using Django.',
        'Implementation of course, student and enrollment management.',
        'Dashboard development for monitoring platform information.',
        'Integration of the application with a PostgreSQL database.',
        'Use of Docker to configure the development environment.',
        'Production deployment using Vercel and PostgreSQL hosted on Neon.',
      ],
    },

    githubUrl: 'https://github.com/Judysonandrade/Sistema-de-Cursos---Desafio_Tecnico_DJANGO-',

    liveUrl: 'https://sistema-de-cursos-desafio-tecnico-d-eosin.vercel.app',

    color: '#111827',
  },


  // =========================================================
  // CELEBRA
  // =========================================================
  {
    title: {
      pt: 'Celebra — Planejador de Aniversário',
      en: 'Celebra — Birthday Planner',
    },

    description: {
      pt: 'Aplicação web autoral desenvolvida para planejar e gerenciar uma experiência temática de aniversário, centralizando participantes, atividades e diferentes etapas da organização.',
      en: 'Original web application developed to plan and manage a birthday-themed experience, centralizing participants, activities and different stages of the organization.',
    },

    kind: {
      pt: 'Aplicação Web',
      en: 'Web Application',
    },

    img: celebraImage,

    technologies: {
      pt: 'Go, HTML, CSS, JavaScript, Docker',
      en: 'Go, HTML, CSS, JavaScript, Docker',
    },

    fileName: 'celebra.go',

    role: {
      pt: 'Desenvolvimento Full Stack',
      en: 'Full Stack Development',
    },

    highlights: {
      pt: [
        'Desenvolvimento de backend web utilizando Go.',
        'Criação da interface utilizando HTML, CSS e JavaScript.',
        'Implementação da lógica de gerenciamento da experiência.',
        'Estruturação de suporte para envio e armazenamento de arquivos.',
        'Criação de endpoint de health check para monitoramento da aplicação.',
        'Containerização da aplicação utilizando Docker.',
        'Deploy e configuração da aplicação em ambiente de produção.',
      ],

      en: [
        'Web backend development using Go.',
        'Interface development using HTML, CSS and JavaScript.',
        'Implementation of the experience management logic.',
        'Implementation of file upload and storage support.',
        'Health check endpoint for application monitoring.',
        'Application containerization using Docker.',
        'Deployment and application configuration in a production environment.',
      ],
    },

    githubUrl: 'https://github.com/judysonandrade707-commits/Sistema-de-Competi-o-',

    liveUrl: 'https://sistema-de-competi-o.onrender.com',

    color: '#20162f',
  },

]