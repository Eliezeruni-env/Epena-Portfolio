import cuadreenvApiImg from "../assets/images/cuadreenv_api.jpg";
import cuadreenvEcoImg from "../assets/images/cuadreenv_ecosystem.jpg";
import projectQueuedImg from "../assets/images/project_queued_placeholder.svg";
import projectConfidentialImg from "../assets/images/project_confidential_placeholder.svg";
import projectSelfHostedApiImg from "../assets/images/project_selfhosted_api_placeholder.svg";
import projectPersonalImg from "../assets/images/project_personal_placeholder.svg";
import collectaWebImg from "../assets/images/collecta_web_app.jpg";
import aprobadoRdImg from "../assets/images/aprobado_rd_app.jpg";
import hrisSystemImg from "../assets/images/hris_system_app.jpg";
import detpPlatformImg from "../assets/images/detp_platform_app.jpg";
import franchelyzcmImg from "../assets/images/franchelyzcm_app.jpg";
import certCertiplusImg from "../assets/images/cert_certiplus_associate.jpg";
import projectflowLoginImg from "../assets/images/projectflow_login.jpg";
import projectflowBoardImg from "../assets/images/projectflow_board.png";
import projectflowDashboardImg from "../assets/images/projectflow_dashboard.png";
import ecoruta1Img from "../assets/images/ecoruta_1.png";
import ecoruta2Img from "../assets/images/ecoruta_2.png";
import ecoruta3Img from "../assets/images/ecoruta_3.png";
import ecoruta4Img from "../assets/images/ecoruta_4.png";
import ecoruta5Img from "../assets/images/ecoruta_5.png";
import ecoruta6Img from "../assets/images/ecoruta_6.png";
import ecoruta7Img from "../assets/images/ecoruta_7.png";
import ecoruta8Img from "../assets/images/ecoruta_8.png";
import usmAnalyticsImg from "../assets/images/cuadreenv_usm_analytics.png";
import usmRbacImg from "../assets/images/cuadreenv_usm_rbac.png";
import usmUsersImg from "../assets/images/cuadreenv_usm_users.png";
import usmGeoImg from "../assets/images/cuadreenv_usm_geo.jpg";
import cuadreenvLandingImg from "../assets/images/cuadreenv_landing.jpg";

import {
  faLayerGroup,
  faCode,
  faBriefcase,
  faHeadset,
} from "@fortawesome/free-solid-svg-icons";

export interface ProjectItemI18n {
  id: string;
  projectType: "work" | "personal" | "upcoming";
  status?: "active" | "queued" | "confidential" | "api-ready";
  category: "all" | "frontend" | "backend" | "security" | "architecture" | "fullstack";
  image: string;
  gallery?: string[];
  tags: string[];
  repoPath: string;
  repoUrls?: { label: string; url: string }[];
  liveUrl?: string;
  demoAccess?: {
    url: string;
    companyRnc: string;
    accounts: { role: { es: string; en: string }; email: string; password: string }[];
    quickTip: { es: string; en: string };
  };
  categoryLabel: { es: string; en: string };
  title: { es: string; en: string };
  shortDesc: { es: string; en: string };
  role: { es: string; en: string };
  overview: { es: string; en: string };
  architectureHighlights: { es: string[]; en: string[] };
  keyFeatures: { es: string[]; en: string[] };
  technicalSpecs: {
    label: { es: string; en: string };
    value: { es: string; en: string };
  }[];
}

export interface CertificateItemI18n {
  id: string;
  title: { es: string; en: string };
  issuer: { es: string; en: string };
  date: string;
  credentialId: string;
  category: { es: string; en: string };
  description: { es: string; en: string };
  skills: string[];
  image?: string;
  inProgress?: boolean;
  verifyUrl?: string;
  pdfUrl?: string;
  skillsUrl?: string;
}

export interface TimelineEntryI18n {
  id: string;
  type: "tech" | "other";
  date: { es: string; en: string };
  title: { es: string; en: string };
  subtitle: { es: string; en: string };
  location: { es: string; en: string };
  description: { es: string; en: string };
  bullets: { es: string[]; en: string[] };
  skills: string[];
  icon: any;
  iconBg: string;
}

export const navTranslations = {
  es: [
    { label: "Sobre Mí", id: "about" },
    { label: "Competencias", id: "expertise" },
    { label: "Proyectos", id: "projects" },
    { label: "Diplomas & CV", id: "certifications" },
    { label: "Trayectoria", id: "history" },
    { label: "Contacto", id: "contact" },
  ],
  en: [
    { label: "About Me", id: "about" },
    { label: "Skills", id: "expertise" },
    { label: "Projects", id: "projects" },
    { label: "Certificates & CV", id: "certifications" },
    { label: "Experience", id: "history" },
    { label: "Contact", id: "contact" },
  ],
};

export const heroTranslations = {
  es: {
    title: "Eliezer Peña",
    role: "Full-Stack Software Engineer · .NET · Node.js · TypeScript · React/Next.js · Angular",
    bio: "Ingeniero Full-Stack especializado en sistemas SaaS multi-tenant, ERP/POS, APIs empresariales y seguridad. Experiencia en Precisa Group, Nurbansoft y DETP, con dominio de .NET, Node.js, TypeScript, React, Angular y PostgreSQL.",
    exploreBtn: "Explorar Proyectos",
    cvBtn: "Ver CV / Resumen",
  },
  en: {
    title: "Eliezer Peña",
    role: "Full-Stack Software Engineer · .NET · Node.js · TypeScript · React/Next.js · Angular",
    bio: "Full-Stack engineer specialized in multi-tenant SaaS systems, ERP/POS platforms, enterprise APIs, and security. Experience across Precisa Group, Nurbansoft, and DETP with .NET, Node.js, TypeScript, React, Angular, and PostgreSQL.",
    exploreBtn: "Explore Projects",
    cvBtn: "View Resume / CV",
  },
};

export const aboutTranslations = {
  es: {
    subtitle: "Perfil & Trayectoria",
    heading: "Sobre Mí",
    description: "Conoce mi trayectoria profesional como desarrollador de software en Precisa Group, Nurbansoft y la DETP, mi formación académica universitaria y técnica, y cómo mis competencias multidisciplinarias aportan valor a cada proyecto.",
    bioTag: "Ingeniería & Experiencia",
    bioTitle: "Quién Soy",
    bioP1: "Soy Eliezer Alberto Peña Zabala, desarrollador Full Stack radicado en República Dominicana. Actualmente me desempeño como Full Stack Developer en Precisa Group desarrollando plataformas corporativas como Collecta Web (React + Express), el Portal Web Gerencial para monitoreo en tiempo real de KPIs de call center (React, Express, Supabase, PostgreSQL) y el Sistema de Recursos Humanos (HRIS). Cuento con trayectoria activa en el área desde el 4 de agosto de 2025, además de experiencia previa en Nurbansoft construyendo sistemas empresariales ERP y POS con arquitectura Onion de 4 capas (ASP.NET y Angular), y en la DETP desarrollando plataformas educativas (Laravel, Vue.js).",
    bioP2: "Aplico principios rigurosos de Clean Architecture, código modular y reutilizable, evitando el 'hardcoding' y promoviendo soluciones altamente escalables, seguras y centradas en una excelente experiencia de usuario.",
    stat1Number: "Actual",
    stat1Label: "En Precisa Group desarrollando Collecta, Portal Gerencial & HRIS",
    stat2Number: "Ago 2025",
    stat2Label: "Inicio continuo en el área de desarrollo (contador en vivo arriba)",
    stat3Number: "Multi",
    stat3Label: "Stack (.NET Onion, Angular, React, Express, PostgreSQL, Laravel, Vue)",
    uniTag: "Educación Superior",
    uniTitle: "Universidad del Caribe (UNICARIBE)",
    uniDegree: "Ingeniería de Software / Sistemas",
    uniLocation: "Santo Domingo, República Dominicana",
    uniDesc: "Formación académica superior en ingeniería de software, arquitectura de sistemas, patrones de diseño, estructuras de datos, modelado relacional y gestión ágil de proyectos.",
    techBTechTag: "Educación Técnica Secundaria",
    techBTechTitle: "Instituto Tecnológico Fabio Amable Mota",
    techBTechDegree: "Bachelor of Technology (BTech) — Diseño de Páginas Web, Recursos Digitales y Multimedia",
    techBTechDates: "Ago 2023 – May 2025",
    techBTechDesc: "Formación técnica especializada en diseño de interfaces multimedia, desarrollo web, equipos informáticos, instalación y configuración de sistemas.",
    mescytTag: "Programa Especializado de Lenguas",
    mescytTitle: "Inglés por Inmersión para la Educación Superior",
    mescytDegree: "Ministerio de Educación Superior, Ciencia y Tecnología (MESCYT)",
    mescytDates: "Nivel B1 / C1 Profesional",
    mescytDesc: "Graduado del Programa de Inglés por Inmersión. Formación intensiva en fluidez verbal, redacción técnica y comunicación corporativa en idioma inglés.",
    languagesTag: "Idiomas & Comunicación",
    languagesTitle: "Dominio de Idiomas & Comunicación",
    langSpanishTitle: "Español",
    langSpanishLevel: "Nativo",
    langSpanishDesc: "Lengua materna. Alta capacidad de articulación técnica, liderazgo de equipos y redacción de requerimientos de negocio.",
    langEnglishTitle: "Inglés",
    langEnglishLevel: "B1 / C1 (Profesional)",
    langEnglishDesc: "Inglés por Inmersión (MESCYT). Comunicación fluida, capacidad de mantener reuniones técnicas, comprensión y redacción de documentación.",
    uniPill1: "Arquitectura Onion & Clean Code",
    uniPill2: "Bases de Datos (SQL Server, PostgreSQL)",
    uniPill3: "Desarrollo Frontend (Angular, React, Vue)",
    uniPill4: "APIs RESTful (ASP.NET, Express, Laravel)",
    outAreaTag: "Habilidades Transferibles",
    outAreaTitle: "Experiencia Laboral Fuera del Área de Tecnología",
    outAreaIntro: "Mi experiencia laboral como agente de call center en gestión de cobros forjó competencias humanas, operativas y de negociación invaluables:",
    pillarCallCenterTitle: "Agente de Call Center — Gestión de Cobros",
    pillarCallCenterDesc: "Gestión telefónica de carteras en mora, negociación asertiva de acuerdos y compromisos de pago, y manejo de objeciones bajo cumplimiento de metas de recuperación. Esta experiencia permitió comprender a fondo la operativa real de un call center, sus métricas y KPIs, inspirando el desarrollo del Portal Web Gerencial en Precisa Group y módulos de software financiero.",
    pillar2Title: "Comunicación Asertiva & Negociación",
    pillar2Desc: "Habilidad probada en call center de cobranzas para dialogar con usuarios y clientes, resolver conflictos y traducir requerimientos de negocio complejos en software accesible y sin fricción.",
    pillar3Title: "Resiliencia & Trabajo Bajo Presión",
    pillar3Desc: "Capacidad comprobada para gestionar prioridades urgentes, resolver contingencias operativas y entregar resultados confiables en entornos de alta exigencia.",
    cvBannerTitle: "¿Deseas consultar mi hoja de vida completa?",
    cvBannerDesc: "Descarga o visualiza mi Curriculum Vitae con el desglose cronológico de mi experiencia.",
    cvBannerBtn: "Ver Curriculum Vitae (PDF)",
  },
  en: {
    subtitle: "Profile & Career",
    heading: "About Me",
    description: "Discover my engineering journey across Precisa Group, Nurbansoft, and the DETP, my higher university and technical degree background, language proficiencies, and how multidisciplinary experience drives quality across every system I build.",
    bioTag: "Engineering & Experience",
    bioTitle: "Who I Am",
    bioP1: "I am Eliezer Alberto Peña Zabala, a Full Stack Developer based in the Dominican Republic. I currently work at Precisa Group engineering corporate platforms including Collecta Web (React + Express email API), the Executive Management Portal for real-time call center KPIs (React, Express, Supabase, PostgreSQL), and the Human Resources System (HRIS). Active in software engineering since August 4, 2025, with experience across Nurbansoft building enterprise ERP and POS systems with 4-tier Onion Architecture (ASP.NET and Angular), and at the DETP building educational platforms (Laravel, Vue.js).",
    bioP2: "I champion Clean Architecture principles, modular and maintainable codebases, zero hardcoding, and scalable designs that prioritize rock-solid security and user-centered ergonomics.",
    stat1Number: "Current",
    stat1Label: "At Precisa Group engineering Collecta, Management Portal & HRIS",
    stat2Number: "Aug 2025",
    stat2Label: "Active continuous engineering journey (live counter above)",
    stat3Number: "Multi",
    stat3Label: "Stack (.NET Onion, Angular, React, Express, PostgreSQL, Laravel, Vue)",
    uniTag: "Higher Education",
    uniTitle: "Universidad del Caribe (UNICARIBE)",
    uniDegree: "Software Systems Engineering",
    uniLocation: "Santo Domingo, Dominican Republic",
    uniDesc: "Higher academic university degree focused on software engineering, system architecture, design patterns, relational data persistence, and agile project leadership.",
    techBTechTag: "Technical Secondary Education",
    techBTechTitle: "Instituto Tecnológico Fabio Amable Mota",
    techBTechDegree: "Bachelor of Technology (BTech) — Web Page, Digital/Multimedia & Information Resources Design",
    techBTechDates: "Aug 2023 – May 2025",
    techBTechDesc: "Specialized technical vocational degree covering multimedia interfaces, modern web design, computer equipment installation, and systems maintenance.",
    mescytTag: "Specialized Language Program",
    mescytTitle: "English Immersion Program for Higher Education",
    mescytDegree: "Ministry of Higher Education, Science and Technology (MESCYT)",
    mescytDates: "B1 / C1 Professional Level",
    mescytDesc: "Graduate of the English Immersion Program for Higher Education. Intensive training in spoken fluency, technical reading, and international business communication.",
    languagesTag: "Languages & Communication",
    languagesTitle: "Languages & Technical Communication",
    langSpanishTitle: "Spanish",
    langSpanishLevel: "Native",
    langSpanishDesc: "Native language. Outstanding technical documentation, team leadership, and cross-functional business analysis skills.",
    langEnglishTitle: "English",
    langEnglishLevel: "B1 / C1 (Professional)",
    langEnglishDesc: "English Immersion Program (MESCYT). Fluent conversational skills, technical meetings, international documentation review, and global team collaboration.",
    uniPill1: "Onion Architecture & Clean Code",
    uniPill2: "Databases (SQL Server, PostgreSQL)",
    uniPill3: "Frontend Engineering (Angular, React, Vue)",
    uniPill4: "RESTful APIs (ASP.NET, Express, Laravel)",
    outAreaTag: "Transferable Skills",
    outAreaTitle: "Work Experience Outside the Tech Field",
    outAreaIntro: "My professional experience as a debt collections call center agent cultivated vital human, operational, and negotiation competencies:",
    pillarCallCenterTitle: "Call Center Agent — Debt Collections & Recovery",
    pillarCallCenterDesc: "Outbound and inbound customer negotiation for delinquent accounts, payment plan agreements, and dispute resolution under demanding recovery targets. This operational field experience provided first-hand knowledge of call center workflows and metrics, directly inspiring the executive KPI portal for Precisa Group and financial reconciliation software.",
    pillar2Title: "Assertive Communication & Negotiation",
    pillar2Desc: "Proven ability honed in debt collection negotiations and customer-facing roles to bridge communication gaps and translate business constraints into frictionless, accessible software.",
    pillar3Title: "Resilience & Composure Under Pressure",
    pillar3Desc: "Demonstrated capacity to handle mission-critical priorities, troubleshoot root causes rapidly, and maintain peak quality in fast-paced operational environments.",
    cvBannerTitle: "Looking to review my full professional resume?",
    cvBannerDesc: "View or download my comprehensive Curriculum Vitae with full chronological breakdown.",
    cvBannerBtn: "View Curriculum Vitae (PDF)",
  },
};

export const expertiseTranslations = {
  es: {
    heading: "Competencias Técnicas",
    card1Title: "Frontend Engineering (Angular, React, Vue)",
    card1Desc: "Desarrollo de interfaces de usuario modernas y modulares orientadas a la experiencia del usuario (UX). Implementación de arquitectura por funcionalidades (feature-based) en Angular, React + Vite, y Vue.js con patrones MVC.",
    card2Title: "Backend & Arquitectura Onion (.NET, Express, Laravel)",
    card2Desc: "Construcción de APIs empresariales para ERP y POS aplicando Arquitectura Onion de 4 capas (Domain, Application, Infrastructure, API). Lógica de negocio, autenticación, control de accesos, roles y servicios en Express.js y Laravel.",
    card3Title: "Bases de Datos, Integración & DevOps",
    card3Desc: "Persistencia y modelado de datos con SQL Server, PostgreSQL y Supabase. Integración y procesamiento de datos (ETL) para dashboards gerenciales, control de versiones con Git/GitHub y buenas prácticas de Clean Code.",
    techStack: "Tech stack:",
  },
  en: {
    heading: "Technical Expertise",
    card1Title: "Frontend Engineering (Angular, React, Vue)",
    card1Desc: "Development of modern, modular UI applications centered on user experience (UX). Implementation of feature-based modular architectures in Angular, React + Vite dashboards, and Vue.js with MVC patterns.",
    card2Title: "Backend & Onion Architecture (.NET, Express, Laravel)",
    card2Desc: "Engineering robust APIs for enterprise ERP and POS platforms applying 4-tier Onion Architecture (Domain, Application, Infrastructure, API). Business logic, authentication, RBAC access control, and Express.js / Laravel microservices.",
    card3Title: "Databases, Data Integration & DevOps",
    card3Desc: "Data persistence and relational schema design using SQL Server, PostgreSQL, and Supabase. Data transformation and ETL pipelines for executive KPI dashboards, Git version control, and Clean Code standards.",
    techStack: "Tech stack:",
  },
};

export const projectTranslations = {
  es: {
    subtitle: "Portafolio de Ingeniería",
    heading: "Proyectos Destacados",
    description: "Explora mis desarrollos divididos en Proyectos de Trabajo Real (Sistemas Empresariales Desarrollados en Precisa Group, Nurbansoft y DETP) y Proyectos Personales.",
    workTabMain: "Proyectos de Trabajo Real",
    workTabSub: "Sistemas empresariales en producción (Precisa Group, Nurbansoft, DETP)",
    personalTabMain: "Proyectos Personales",
    personalTabSub: "Quincena, MiCualto, TamoEnWork (ProjectFlow), CreditFlow, fastApi-Learn, CuadreEnv, EcoRuta RD & más",
    upcomingTabMain: "Próximos Proyectos",
    upcomingTabSub: "Proyectos personales en cola para crear pronto (TenantFlow, Games World, FilmRadar)",
    upcomingSectionBanner: "Apartado de Próximos Proyectos Personales: ideas y plataformas que aún no hemos iniciado y que están en nuestra cola de desarrollo para crear próximamente.",
    filterAll: "Todos",
    filterPrecisa: "Precisa Group",
    filterNurbansoft: "Nurbansoft (ERP / POS)",
    filterDetp: "DETP (Laravel / Vue)",
    filterCuadreEnv: "CuadreEnv Ecosystem",
    filterCuadreEnvUSM: "CuadreEnv USM",
    filterQuincena: "Quincena",
    filterMiCualto: "MiCualto",
    filterProjectFlow: "TamoEnWork (ProjectFlow)",
    filterCreditFlow: "CreditFlow",
    filterFastApiLearn: "fastApi-Learn (API)",
    filterLabDatos: "LabDatos-Devops",
    filterEcoRuta: "EcoRuta RD",
    filterFranchelyZcm: "Franchely Zabala Web",
    filterFilmRadar: "FilmRadar",
    filterGamesWorld: "Games World",
    filterMlbStats: "MLB Stats",
    filterTenantFlow: "TenantFlow",
    filterUiLabs: "Frontend & UI Labs",
    filterFullStack: "Full-Stack & Next.js",
    viewDetailBtn: "Explorar Ficha Técnica",
    visitSite: "Ver Sitio Web",
    visitSiteBtn: "Visitar Sitio Web en Vivo",
    liveLinkField: "URL en Producción",
    modalOverview: "Descripción General",
    modalArch: "Aspectos Clave de Arquitectura",
    modalFeatures: "Módulos y Funcionalidades Principales",
    modalTech: "Tecnologías & Herramientas Empleadas",
    modalClose: "Cerrar",
    queuedBadge: "En Cola · Aún no iniciado",
    queuedNoticeTitle: "Proyecto en cola de trabajos personales",
    queuedNoticeDesc: "Este proyecto aún no lo hemos empezado. Forma parte de nuestra cola de trabajos personales planificados para desarrollar próximamente.",
    confidentialBadge: "Confidencial · Sin capturas",
    confidentialNoticeTitle: "Proyecto confidencial — Capturas omitidas",
    confidentialNoticeDesc: "Por motivos de confidencialidad y políticas de privacidad empresarial, no publicamos capturas de pantalla de esta plataforma.",
    apiReadyBadge: "Self-Hosted API · Solo Backend",
    apiReadyNoticeTitle: "Estado actual: API REST Self-Hosted (Solo Backend)",
    apiReadyNoticeDesc: "Este proyecto corresponde a una API REST desplegada en infraestructura propia (self-hosted), sin dominio público web ni interfaz frontend asociada.",
  },
  en: {
    subtitle: "Engineering Portfolio",
    heading: "Featured Projects",
    description: "Explore my work categorized into Real-World Production Systems (Engineered across Precisa Group, Nurbansoft, and DETP) and Personal Projects.",
    workTabMain: "Real-World Projects",
    workTabSub: "Enterprise production platforms (Precisa Group, Nurbansoft, DETP)",
    personalTabMain: "Personal Projects",
    personalTabSub: "Quincena, MiCualto, TamoEnWork (ProjectFlow), CreditFlow, fastApi-Learn, CuadreEnv, EcoRuta RD & more",
    upcomingTabMain: "Upcoming Projects",
    upcomingTabSub: "Personal projects queued to be built soon (TenantFlow, Games World, FilmRadar)",
    upcomingSectionBanner: "Upcoming Personal Projects Roadmap: personal project ideas that haven't been started yet and are queued to be built soon.",
    filterAll: "All",
    filterPrecisa: "Precisa Group",
    filterNurbansoft: "Nurbansoft (ERP / POS)",
    filterDetp: "DETP (Laravel / Vue)",
    filterCuadreEnv: "CuadreEnv Ecosystem",
    filterCuadreEnvUSM: "CuadreEnv USM",
    filterQuincena: "Quincena",
    filterMiCualto: "MiCualto",
    filterProjectFlow: "TamoEnWork (ProjectFlow)",
    filterCreditFlow: "CreditFlow",
    filterFastApiLearn: "fastApi-Learn (API)",
    filterLabDatos: "LabDatos-Devops",
    filterEcoRuta: "EcoRuta RD",
    filterFranchelyZcm: "Franchely Zabala Web",
    filterFilmRadar: "FilmRadar",
    filterGamesWorld: "Games World",
    filterMlbStats: "MLB Stats",
    filterTenantFlow: "TenantFlow",
    filterUiLabs: "Frontend & UI Labs",
    filterFullStack: "Full-Stack & Next.js",
    viewDetailBtn: "View Technical Specs",
    visitSite: "Visit Website",
    visitSiteBtn: "Visit Live Website",
    liveLinkField: "Production Live URL",
    modalOverview: "System Overview",
    modalArch: "Key Architectural Highlights",
    modalFeatures: "Core Modules & Features",
    modalTech: "Technologies & Tools Used",
    modalClose: "Close",
    queuedBadge: "Queued · Not started yet",
    queuedNoticeTitle: "Queued Personal Project",
    queuedNoticeDesc: "We haven't started this project yet. It is currently in our personal projects queue scheduled to be built in the future.",
    confidentialBadge: "Confidential · NDA",
    confidentialNoticeTitle: "Confidential Project — Screenshots Omitted",
    confidentialNoticeDesc: "Due to confidentiality and corporate privacy policies, public screenshots of this platform are not displayed.",
    apiReadyBadge: "Self-Hosted API · Backend Only",
    apiReadyNoticeTitle: "Current Status: Self-Hosted REST API (Backend Only)",
    apiReadyNoticeDesc: "This project is a REST API deployed on self-hosted infrastructure without a public web domain or frontend UI.",
  },
};

export const projectsDataI18n: ProjectItemI18n[] = [
  // ==========================================
  // PROYECTOS DE TRABAJO REAL (PRECISA GROUP, NURBANSOFT, DETP)
  // ==========================================
  {
    id: "precisa-portal-gerencial",
    projectType: "work",
    status: "confidential",
    category: "fullstack",
    image: projectConfidentialImg,
    tags: ["React", "Express.js", "Supabase", "PostgreSQL", "APIs REST", "Data Processing"],
    repoPath: "C:\\Users\\pelie\\source\\repos\\Precisa\\portal-gerencial",
    categoryLabel: { es: "Precisa Group • Dashboard de Gestión & Métricas", en: "Precisa Group • Management & KPI Dashboard" },
    title: {
      es: "Portal Web Gerencial — Precisa Group",
      en: "Executive Management Portal — Precisa Group",
    },
    shortDesc: {
      es: "Dashboard interno de gestión y métricas (KPIs) del call center (agentes activos, volumen de llamadas, ventas). Sin capturas públicas por motivos de confidencialidad.",
      en: "Internal executive dashboard for call center KPI monitoring (active agents, call volume, sales). Screenshots omitted due to confidentiality.",
    },
    role: { es: "Full Stack Developer", en: "Full Stack Developer" },
    overview: {
      es: "Desarrollo de un portal interno orientado a la gestión de usuarios y monitoreo de indicadores operativos (KPIs) de la empresa. Permite consultar información de los agentes del call center, incluyendo su estado de actividad, cantidad de agentes activos, volumen de llamadas realizadas durante determinados períodos, tarjetas vendidas y otros indicadores relevantes para la toma de decisiones. El sistema obtiene y procesa información proveniente de un sistema principal de la empresa, realizando una extracción y transformación de datos (ETL) para posteriormente presentarlos mediante dashboards y métricas de fácil interpretación.",
      en: "Internal portal dedicated to user management and real-time operational KPI monitoring. Enables leadership to track call center agents' live activity states, call volume throughput across periods, card sales, and performance benchmarks. The platform ingests data from the core enterprise system, performs automated extraction and transformation (ETL), and renders intuitive visual dashboards.",
    },
    architectureHighlights: {
      es: [
        "Extracción y transformación de datos (ETL) conectando con el sistema central de la empresa.",
        "Arquitectura frontend en React con visualización gráfica de métricas de fácil interpretación.",
        "API en Express.js con persistencia y sincronización mediante Supabase y PostgreSQL.",
        "Filtros dinámicos por períodos, agentes y departamentos operativos.",
      ],
      en: [
        "Data ingestion and transformation (ETL) pipeline connecting to the primary corporate platform.",
        "Responsive React frontend presenting intuitive KPI telemetry and status indicators.",
        "Express.js backend with Supabase and PostgreSQL database storage.",
        "Multi-dimensional filtering by time periods, agent IDs, and department queues.",
      ],
    },
    keyFeatures: {
      es: [
        "Monitoreo de Call Center en Vivo: Agentes activos, llamadas cursadas y estados de conexión.",
        "Gestión de Usuarios y Roles: Control administrativo de accesos y visualización por rangos.",
        "Métricas de Ventas: Registro de tarjetas vendidas y metas comerciales por período.",
        "Reportes Ejecutivos: Consolidación de datos procesados para la toma de decisiones directivas.",
      ],
      en: [
        "Live Call Center Monitoring: Active agent headcount, call volume, and presence states.",
        "User & Role Governance: Role-scoped access control and hierarchical team visibility.",
        "Sales Telemetry: Real-time tracking of cards sold and departmental conversion goals.",
        "Executive Reporting: Consolidated analytics aiding strategic management decisions.",
      ],
    },
    technicalSpecs: [
      { label: { es: "Frontend", en: "Frontend" }, value: { es: "React + Modern UI", en: "React + Modern UI" } },
      { label: { es: "Backend", en: "Backend" }, value: { es: "Express.js RESTful API", en: "Express.js RESTful API" } },
      { label: { es: "Base de Datos", en: "Database" }, value: { es: "Supabase + PostgreSQL", en: "Supabase + PostgreSQL" } },
      { label: { es: "Procesamiento", en: "Data Processing" }, value: { es: "ETL & Agregación de Métricas", en: "ETL & Metrics Aggregation" } },
    ],
  },
  {
    id: "precisa-hris",
    projectType: "work",
    category: "fullstack",
    image: hrisSystemImg,
    tags: ["React", "Express.js", "Supabase", "PostgreSQL", "APIs REST", "Clean Architecture"],
    repoPath: "C:\\Users\\pelie\\source\\repos\\Precisa\\hris-api",
    categoryLabel: { es: "Precisa Group • Plataforma de Recursos Humanos", en: "Precisa Group • Human Resources Platform" },
    title: {
      es: "Sistema de Recursos Humanos (HRIS) — Precisa Group",
      en: "Human Resources Platform (HRIS) — Precisa Group",
    },
    shortDesc: {
      es: "Plataforma web integral para la gestión centralizada de los procesos de Recursos Humanos de la empresa, administración del personal, lógica de negocio y APIs REST.",
      en: "Comprehensive Human Resources web platform centralizing employee records, business logic, REST APIs, and administrative workforce processes.",
    },
    role: { es: "Full Stack Developer", en: "Full Stack Developer" },
    overview: {
      es: "Desarrollo de una plataforma web para la gestión integral de los procesos de Recursos Humanos de Precisa Group. El sistema centraliza diferentes procesos relacionados con la administración del personal, permitiendo gestionar y consultar información de los colaboradores desde una plataforma unificada. Participación activa en el desarrollo tanto del frontend como del backend, incluyendo la construcción de interfaces, lógica de negocio, APIs y gestión de datos.",
      en: "Comprehensive platform centralizing Human Resources workflows across Precisa Group. The system allows administrative staff to manage employee records, contracts, and workforce documentation in a single unified interface. Actively engineered both frontend and backend layers, crafting intuitive UI views, business services, REST APIs, and database schemas.",
    },
    architectureHighlights: {
      es: [
        "Desarrollo Full Stack integral: Frontend en React y Backend en Express.js.",
        "Persistencia robusta y relacional sobre PostgreSQL gestionado a través de Supabase.",
        "Separación modular de servicios para gestión de colaboradores y expedientes.",
        "Seguridad y control de acceso granular a información confidencial de nómina y personal.",
      ],
      en: [
        "End-to-end Full Stack engineering: React frontend coupled with an Express.js backend.",
        "Robust relational data persistence on PostgreSQL backed by Supabase.",
        "Modular service architecture for employee files, leaves, and organizational charts.",
        "Role-scoped access control protecting confidential employee and payroll data.",
      ],
    },
    keyFeatures: {
      es: [
        "Expedientes de Colaboradores: Consulta y actualización centralizada de datos de personal.",
        "Administración de Procesos de RRHH: Gestión de solicitudes, permisos y registros internos.",
        "APIs REST Modulares: Endpoints estructurados para la integración ágil entre módulos.",
        "Gestión de Datos Segura: Validación estricta y protección de datos sensibles de la organización.",
      ],
      en: [
        "Employee Directory: Centralized inquiry and management of staff files.",
        "HR Workflow Management: Tracking requests, employee documentation, and company records.",
        "Modular REST APIs: Well-structured endpoints enabling cross-module integrations.",
        "Data Security: Stringent validations safeguarding sensitive organizational records.",
      ],
    },
    technicalSpecs: [
      { label: { es: "Frontend", en: "Frontend" }, value: { es: "React + Custom Components", en: "React + Custom Components" } },
      { label: { es: "Backend", en: "Backend" }, value: { es: "Express.js RESTful API", en: "Express.js RESTful API" } },
      { label: { es: "Persistencia", en: "Persistence" }, value: { es: "Supabase + PostgreSQL", en: "Supabase + PostgreSQL" } },
      { label: { es: "Arquitectura", en: "Architecture" }, value: { es: "Clean Service Layer", en: "Clean Service Layer" } },
    ],
  },
  {
    id: "precisa-collecta-web",
    projectType: "work",
    category: "frontend",
    image: collectaWebImg,
    liveUrl: "https://collecta.do/",
    tags: ["React", "Express.js", "JavaScript/TypeScript", "APIs REST", "Email Gateway"],
    repoPath: "C:\\Users\\pelie\\source\\repos\\Precisa\\collecta",
    categoryLabel: { es: "Precisa Group • Aplicación Web Corporativa", en: "Precisa Group • Corporate Web Application" },
    title: {
      es: "Collecta Web — Precisa Group",
      en: "Collecta Web — Precisa Group",
    },
    shortDesc: {
      es: "Aplicación web corporativa orientada a presentar información y servicios de la empresa, con API en Express.js encargada de gestionar el envío y recepción de correos electrónicos.",
      en: "Corporate web application showcasing company services, backed by an Express.js API managing transactional email messaging and inquiries.",
    },
    role: { es: "Full Stack Developer", en: "Full Stack Developer" },
    overview: {
      es: "Desarrollo de una aplicación web corporativa orientada a presentar información y servicios de Precisa Group. El proyecto fue construido con React y complementado con una API desarrollada en Express.js, encargada principalmente de gestionar el envío y recepción de correos electrónicos y solicitudes desde la plataforma de forma segura y confiable.",
      en: "Corporate web platform engineered to present the full portfolio of enterprise services for Precisa Group. Built with React for interactive presentation and supported by an Express.js API dedicated to dispatching and managing transactional email communications and inquiries.",
    },
    architectureHighlights: {
      es: [
        "Frontend interactivo y de alto impacto visual desarrollado en React.",
        "API backend desacoplada en Express.js para procesamiento de formularios y correos.",
        "Manejo asíncrono de solicitudes y validaciones de entrada para prevención de spam.",
        "Integración con servicios de mensajería empresarial.",
      ],
      en: [
        "High-performance interactive React frontend with responsive layout.",
        "Decoupled Express.js backend API processing forms and email communications.",
        "Asynchronous handling with anti-spam and strict payload validations.",
        "Reliable integration with enterprise SMTP and mail transport gateways.",
      ],
    },
    keyFeatures: {
      es: [
        "Catálogo de Servicios Corporativos: Presentación fluida y profesional de la oferta empresarial.",
        "Gestión de Correos Electrónicos: API especializada en el despacho y recepción de mensajes.",
        "Formularios Asíncronos: Validación en tiempo real y confirmaciones instantáneas.",
      ],
      en: [
        "Corporate Service Showcase: Clean, modern display of institutional offerings.",
        "Email Gateway: Specialized API dispatching and monitoring inbound customer inquiries.",
        "Asynchronous Inquiries: Real-time form validation with user instant feedback.",
      ],
    },
    technicalSpecs: [
      { label: { es: "Frontend", en: "Frontend" }, value: { es: "React + JavaScript/TypeScript", en: "React + JavaScript/TypeScript" } },
      { label: { es: "Backend", en: "Backend" }, value: { es: "Express.js REST API", en: "Express.js REST API" } },
      { label: { es: "Protocolo", en: "Protocols" }, value: { es: "RESTful JSON / SMTP", en: "RESTful JSON / SMTP" } },
    ],
  },
  {
    id: "precisa-crm-carteras-caasd",
    projectType: "work",
    status: "confidential",
    category: "backend",
    image: projectConfidentialImg,
    tags: ["Odoo 19", "Python", "PostgreSQL", "OWL", "QWeb", "Docker", "SHA-256"],
    repoPath: "C:\\Users\\pelie\\source\\repos\\Precisa\\odoo-carteras",
    categoryLabel: { es: "Precisa Group • CRM de Cobranza CAASD", en: "Precisa Group • CAASD Collections CRM" },
    title: {
      es: "CRM de Gestión de Carteras y Cobranza — CAASD",
      en: "Portfolio and Collections CRM — CAASD",
    },
    shortDesc: {
      es: "Módulo empresarial Odoo 19 para importación masiva, conciliación multimoneda y seguridad transaccional de carteras de cobranza. Sin capturas públicas por motivos de confidencialidad.",
      en: "Enterprise Odoo 19 module for bulk imports, multicurrency reconciliation, and secure transaction management of collections portfolios. Screenshots omitted due to confidentiality.",
    },
    role: { es: "Backend & Odoo Developer", en: "Backend & Odoo Developer" },
    overview: {
      es: "Módulo empresarial desarrollado en Odoo 19 Community para importar, validar, conciliar y auditar carteras de cobranza. El motor soporta XLSX, TXT y CSV, protege contra inyección de fórmulas y realiza reimportaciones incrementales idempotentes mediante hashes SHA-256. Por motivos de confidencialidad y resguardo de datos sensibles del cliente, no se muestran capturas de pantalla de este sistema.",
      en: "Enterprise module for Odoo 19 Community that imports, validates, reconciles, and audits debt collections portfolios. It supports XLSX, TXT, and CSV, protects against spreadsheet formula injection, and provides idempotent snapshot/delta reimports using SHA-256 hashes. Due to client confidentiality and sensitive data protection, no screenshots of this system are publicly displayed.",
    },
    architectureHighlights: {
      es: [
        "Motor transaccional Snapshot/Delta con SHA-256.",
        "Conciliación financiera exacta con Decimal en DOP, USD y EUR.",
        "Reversión automática ante descuadres y cargas parciales.",
        "Seguridad servidor mediante ACL e ir.rule.",
      ],
      en: [
        "Transactional Snapshot/Delta engine using SHA-256.",
        "Exact Decimal reconciliation in DOP, USD, and EUR.",
        "Automatic rollback for reconciliation mismatches and partial loads.",
        "Server-side authorization through ACL and ir.rule.",
      ],
    },
    keyFeatures: {
      es: [
        "Importación masiva XLSX, TXT y CSV.",
        "Protección contra inyección de fórmulas.",
        "Conciliación multimoneda sin errores de punto flotante.",
        "Auditoría completa de cargas, cambios y reversiones.",
      ],
      en: [
        "Bulk XLSX, TXT, and CSV import workflows.",
        "Spreadsheet formula-injection protection.",
        "Multicurrency reconciliation without floating-point drift.",
        "Complete load, change, and rollback auditing.",
      ],
    },
    technicalSpecs: [
      { label: { es: "Plataforma", en: "Platform" }, value: { es: "Odoo 19 Community", en: "Odoo 19 Community" } },
      { label: { es: "Backend", en: "Backend" }, value: { es: "Python + PostgreSQL", en: "Python + PostgreSQL" } },
      { label: { es: "Frontend", en: "Frontend" }, value: { es: "OWL + QWeb", en: "OWL + QWeb" } },
      { label: { es: "Despliegue", en: "Deployment" }, value: { es: "Docker + GitLab CI", en: "Docker + GitLab CI" } },
    ],
  },
  {
    id: "precisa-legal-app",
    projectType: "work",
    status: "confidential",
    category: "fullstack",
    image: projectConfidentialImg,
    tags: ["LegalTech", "Full Stack", "Confidencial", "Enterprise"],
    repoPath: "C:\\Users\\pelie\\source\\repos\\Precisa\\legal-app",
    categoryLabel: { es: "Precisa Group • Gestión Legal (Confidencial)", en: "Precisa Group • Legal Management (Confidential)" },
    title: {
      es: "Legal-App — Plataforma de Gestión Legal",
      en: "Legal-App — Legal Management Platform",
    },
    shortDesc: {
      es: "Plataforma empresarial para la gestión de procesos legales y expedientes. No se muestran capturas públicas por motivos de confidencialidad (descripción técnica detallada en actualización).",
      en: "Enterprise platform for legal workflow and case management. Screenshots are omitted due to confidentiality (full technical overview coming soon).",
    },
    role: { es: "Full Stack Developer", en: "Full Stack Developer" },
    overview: {
      es: "Sistema empresarial privado orientado a la gestión de procesos y expedientes legales. Por políticas de confidencialidad corporativa no se publican capturas de pantalla de la interfaz. La descripción técnica completa se agregará próximamente.",
      en: "Private enterprise system dedicated to legal case and workflow management. Due to corporate confidentiality policies, interface screenshots are not publicly shown. Full technical details will be added shortly.",
    },
    architectureHighlights: {
      es: [
        "Sistema empresarial de acceso restringido bajo políticas de confidencialidad.",
        "Arquitectura modular orientada a trazabilidad y seguridad de la información.",
      ],
      en: [
        "Restricted-access enterprise platform governed by confidentiality policies.",
        "Modular architecture focused on auditability and data security.",
      ],
    },
    keyFeatures: {
      es: [
        "Gestión centralizada de procesos y documentación legal.",
        "Control de acceso seguro y auditoría interna.",
      ],
      en: [
        "Centralized management of legal workflows and documentation.",
        "Secure access control and internal auditing.",
      ],
    },
    technicalSpecs: [
      { label: { es: "Visibilidad", en: "Visibility" }, value: { es: "Confidencial — Sin capturas públicas", en: "Confidential — No public screenshots" } },
      { label: { es: "Rol", en: "Role" }, value: { es: "Full Stack Developer", en: "Full Stack Developer" } },
    ],
  },
  {
    id: "precisa-contact-center-b2b",
    projectType: "work",
    status: "confidential",
    category: "fullstack",
    image: projectConfidentialImg,
    tags: ["Node.js", "Express 5", "TypeScript", "React 19", "PostgreSQL", "Odoo CRM", "Omnileads"],
    repoPath: "C:\\Users\\pelie\\source\\repos\\Precisa\\contact-center-b2b",
    categoryLabel: { es: "Precisa Group • Analítica y Facturación B2B", en: "Precisa Group • B2B Analytics and Billing" },
    title: {
      es: "Plataforma Analítica y Facturación B2B de Contact Center",
      en: "Contact Center Analytics and B2B Billing Platform",
    },
    shortDesc: {
      es: "API y portales gerencial/web que integran Odoo CRM y Omnileads, presencia en vivo, métricas materializadas y facturación mensual automatizada.",
      en: "API and management/web portals integrating Odoo CRM and Omnileads, live presence, materialized metrics, and automated monthly billing.",
    },
    role: { es: "Full Stack Developer", en: "Full Stack Developer" },
    overview: {
      es: "Ecosistema de analítica y facturación para operaciones de contact center. Integra Odoo CRM y Omnileads, materializa métricas en PostgreSQL y expone portales gerenciales construidos en React 19 y Vite.",
      en: "Analytics and billing ecosystem for contact center operations. It integrates Odoo CRM and Omnileads, materializes metrics in PostgreSQL, and exposes management portals built with React 19 and Vite.",
    },
    architectureHighlights: {
      es: [
        "Materialización periódica con node-cron: latencia reducida de más de 10 segundos a menos de 300 ms.",
        "API Keys B2B con hash criptográfico y ConfigurationHub.",
        "Presencia de agentes y normalización horaria GMT-4.",
        "Exportaciones ExcelJS/Puppeteer y facturación mensual automatizada.",
      ],
      en: [
        "node-cron materialization jobs reducing metric latency from 10+ seconds to under 300 ms.",
        "Cryptographically hashed B2B API keys and ConfigurationHub.",
        "Agent presence telemetry and GMT-4 time normalization.",
        "ExcelJS/Puppeteer exports and automated monthly billing.",
      ],
    },
    keyFeatures: {
      es: [
        "Portal Gerencial y Portal Web en React 19/Vite.",
        "Integración en tiempo real con Odoo CRM y Omnileads.",
        "Dashboards de presencia y operación.",
        "API Keys B2B y facturación mensual.",
      ],
      en: [
        "React 19/Vite management and customer portals.",
        "Real-time Odoo CRM and Omnileads integration.",
        "Presence and operational dashboards.",
        "B2B API keys and monthly billing.",
      ],
    },
    technicalSpecs: [
      { label: { es: "Backend", en: "Backend" }, value: { es: "Node.js 24 + Express 5 + TypeScript", en: "Node.js 24 + Express 5 + TypeScript" } },
      { label: { es: "Frontend", en: "Frontend" }, value: { es: "React 19 + Vite", en: "React 19 + Vite" } },
      { label: { es: "Datos", en: "Data" }, value: { es: "PostgreSQL + node-cron", en: "PostgreSQL + node-cron" } },
      { label: { es: "Integraciones", en: "Integrations" }, value: { es: "Odoo CRM + Omnileads", en: "Odoo CRM + Omnileads" } },
    ],
  },
  {
    id: "precisa-aprobado-rd",
    projectType: "work",
    category: "fullstack",
    image: aprobadoRdImg,
    tags: ["Next.js 15", "React", "Node.js", "PostgreSQL", "Supabase RLS", "MIO", "CardNET"],
    repoPath: "C:\\Users\\pelie\\source\\repos\\Precisa\\aprobado-rd",
    categoryLabel: { es: "Precisa Group • Fintech / PropTech", en: "Precisa Group • Fintech / PropTech" },
    title: {
      es: "AprobadoRD — Plataforma hipotecaria Mi Vivienda",
      en: "AprobadoRD — Mi Vivienda Mortgage Platform",
    },
    shortDesc: {
      es: "Flujo digital oficial de 7 pasos Mi Vivienda/FONVIVIENDA con checklist documental, backoffice, RLS, i18n y pagos MIO/CardNET.",
      en: "Official seven-step Mi Vivienda/FONVIVIENDA digital workflow with document checklist, backoffice, RLS, i18n, and MIO/CardNET payments.",
    },
    role: { es: "Full Stack Developer", en: "Full Stack Developer" },
    overview: {
      es: "Plataforma Fintech/PropTech desarrollada para implementar el flujo oficial de solicitud Mi Vivienda. Incluye wizard documental, panel Backoffice, seguridad RLS y validaciones automatizadas.",
      en: "Fintech/PropTech platform implementing the official Mi Vivienda mortgage application workflow. It includes a documentary wizard, Backoffice panel, RLS security, and automated validation.",
    },
    architectureHighlights: {
      es: [
        "Wizard oficial de siete pasos Mi Vivienda/FONVIVIENDA.",
        "Pruebas automatizadas de Row-Level Security en Supabase.",
        "Auditoría responsive para 390, 768 y 1440 px.",
        "Paridad i18n español/inglés e integraciones de pago.",
      ],
      en: [
        "Official seven-step Mi Vivienda/FONVIVIENDA wizard.",
        "Automated Supabase Row-Level Security test suite.",
        "Responsive audits at 390, 768, and 1440 px.",
        "Spanish/English i18n parity and payment integrations.",
      ],
    },
    keyFeatures: {
      es: [
        "Checklist documental y validación de solicitud.",
        "Panel administrativo Backoffice.",
        "Seguridad RLS y auditoría de datos.",
        "Pagos MIO/CardNET.",
      ],
      en: [
        "Document checklist and application validation.",
        "Administrative Backoffice panel.",
        "RLS security and data auditing.",
        "MIO/CardNET payment gateways.",
      ],
    },
    technicalSpecs: [
      { label: { es: "Frontend", en: "Frontend" }, value: { es: "Next.js 15 + React", en: "Next.js 15 + React" } },
      { label: { es: "Backend", en: "Backend" }, value: { es: "Node.js", en: "Node.js" } },
      { label: { es: "Datos", en: "Data" }, value: { es: "PostgreSQL + Supabase RLS", en: "PostgreSQL + Supabase RLS" } },
      { label: { es: "Idiomas", en: "Languages" }, value: { es: "Español + Inglés", en: "Spanish + English" } },
    ],
  },
  {
    id: "nurbansoft-erp-pos",
    projectType: "work",
    category: "backend",
    image: cuadreenvApiImg,
    tags: ["ASP.NET Web API", "Onion Architecture", "Angular", "Blazor", "C#", "SQL Server", "Clean Architecture"],
    repoPath: "C:\\Users\\pelie\\source\\repos\\MyDev\\cuadreEnv\\api",
    categoryLabel: { es: "Nurbansoft • Sistemas ERP & POS", en: "Nurbansoft • ERP & POS Systems" },
    title: {
      es: "Sistemas ERP & POS — Nurbansoft",
      en: "ERP & POS Enterprise Systems — Nurbansoft",
    },
    shortDesc: {
      es: "Desarrollo de APIs en ASP.NET con Arquitectura Onion de 4 capas (Domain, Application, Infrastructure, API) para ERP y POS, frontend modular en Angular y sistema de gestión de usuarios con Blazor.",
      en: "Development of ASP.NET APIs for ERP and POS enterprise systems applying 4-tier Onion Architecture, feature-based Angular frontend, and Blazor user management.",
    },
    role: { es: "Junior Software Developer", en: "Junior Software Developer" },
    overview: {
      es: "Durante 2 años a tiempo completo en Nurbansoft, participé en el desarrollo de APIs en ASP.NET para sistemas empresariales ERP y POS, aplicando una arquitectura Onion de 4 capas (Domain, Application, Infrastructure y API) para asegurar escalabilidad y mantenibilidad. Implementación de funcionalidades backend como autenticación, gestión de roles, control de accesos y lógica de negocio. Desarrollo frontend en Angular utilizando una arquitectura basada en características (feature-based), creando módulos organizados y reutilizables. Construcción de un sistema de gestión de usuarios con ASP.NET en el backend y Blazor en el frontend, incluyendo gestión de usuarios, roles y permisos. Aplicación rigurosa de principios Clean Architecture y código mantenible sin hardcoding.",
      en: "Across 2 years full-time at Nurbansoft, developed ASP.NET APIs for enterprise ERP and POS systems applying a 4-tier Onion architecture (Domain, Application, Infrastructure, and API) to ensure scalability and maintainability. Implemented backend features including authentication, role management, access control, and business logic. Engineered frontend applications in Angular using feature-based architecture, creating organized, reusable modules. Built a user management system with ASP.NET on the backend and Blazor on the frontend, encompassing user, role, and permission management, adhering to Clean Architecture and avoid hardcoding.",
    },
    architectureHighlights: {
      es: [
        "Arquitectura Onion de 4 capas (Domain, Application, Infrastructure, API).",
        "Frontend en Angular con arquitectura orientada a características (feature-based).",
        "Sistema de gobierno de usuarios con ASP.NET en backend y Blazor en frontend.",
        "Clean Code y Clean Architecture eliminando el hardcoding y maximizando la reutilización.",
      ],
      en: [
        "4-tier Clean Onion Architecture (Domain, Application, Infrastructure, API).",
        "Feature-based Angular frontend architecture delivering reusable UI modules.",
        "User governance platform with ASP.NET backend and Blazor frontend.",
        "Strict Clean Code practices avoiding hardcoding and ensuring high testability.",
      ],
    },
    keyFeatures: {
      es: [
        "APIs Transaccionales para ERP & POS: Control de ventas, inventario y arqueo.",
        "Autenticación & RBAC: Control estricto de accesos y privilegios por rol.",
        "Módulos Reutilizables en Angular: Componentes desacoplados enfocados en experiencia de usuario.",
        "Gestión de Usuarios con Blazor: Administración centralizada de credenciales y permisos.",
      ],
      en: [
        "Transactional ERP & POS APIs: Handling retail sales, inventory, and register balancing.",
        "Authentication & RBAC: Fine-grained access control and role assignment.",
        "Reusable Angular Modules: Component-driven UI prioritizing seamless cashier workflows.",
        "Blazor User Administration: Centralized management of roles, claims, and credentials.",
      ],
    },
    technicalSpecs: [
      { label: { es: "Backend", en: "Backend" }, value: { es: "ASP.NET Web API (C#)", en: "ASP.NET Web API (C#)" } },
      { label: { es: "Arquitectura", en: "Architecture" }, value: { es: "4-Tier Onion Architecture", en: "4-Tier Onion Architecture" } },
      { label: { es: "Frontend", en: "Frontend" }, value: { es: "Angular (Feature-Based) + Blazor", en: "Angular (Feature-Based) + Blazor" } },
      { label: { es: "Base de Datos", en: "Database" }, value: { es: "Microsoft SQL Server", en: "Microsoft SQL Server" } },
    ],
  },
  {
    id: "detp-educational-platform",
    projectType: "work",
    category: "fullstack",
    image: detpPlatformImg,
    tags: ["Laravel", "Vue.js", "PHP", "MySQL", "MVC", "REST API"],
    repoPath: "C:\\Users\\pelie\\source\\repos\\MyDev",
    categoryLabel: { es: "DETP • Plataforma de Educación Técnico Profesional", en: "DETP • Vocational Education Platform" },
    title: {
      es: "Plataforma de Vinculación & Pasantías — DETP",
      en: "Internship & Administrative Platform — DETP",
    },
    shortDesc: {
      es: "Plataforma desarrollada para la Dirección de Educación Técnico Profesional (DETP) para conectar estudiantes de institutos técnicos con empresas, gestionar pasantías, inventario de materiales y finanzas.",
      en: "Platform engineered for the Directorate of Technical and Vocational Education (DETP) connecting students with companies for internship placement, material tracking, and center finances.",
    },
    role: { es: "Trainee Software Developer", en: "Trainee Software Developer" },
    overview: {
      es: "Participación en el desarrollo de una plataforma para la Dirección de Educación Técnico Profesional (DETP), diseñada para conectar estudiantes de institutos técnicos con empresas y facilitar la gestión de pasantías. La plataforma también funcionó como un sistema administrativo integral, permitiendo a los administradores gestionar información de centros educativos específicos, incluyendo el seguimiento de entrada y salida de materiales, gestión de registros financieros y monitoreo de matrículas estudiantiles. Desarrollo utilizando Laravel para el backend y Vue.js para el frontend bajo el patrón Modelo-Vista-Controlador (MVC).",
      en: "Contributed to developing an educational platform for the Directorate of Technical and Vocational Education (DETP), designed to connect technical institute students with hiring companies and streamline internship coordination. The platform also served as a comprehensive administrative center system: tracking inventory movements, managing financial balances, and auditing student enrollment. Developed using Laravel on the backend and Vue.js on the frontend following the MVC pattern.",
    },
    architectureHighlights: {
      es: [
        "Patrón Modelo-Vista-Controlador (MVC) con Laravel y Vue.js.",
        "Módulo de vinculación de estudiantes con empresas para pasantías laborales.",
        "Módulo de gestión administrativa: inventario de materiales, finanzas y matrículas.",
        "Desarrollo colaborativo en equipo con control de versiones Git.",
      ],
      en: [
        "Model-View-Controller (MVC) architecture leveraging Laravel and Vue.js.",
        "Student-company internship placement and progress tracking module.",
        "School administration module: material inventory, financial ledger, and enrollment.",
        "Collaborative agile development with Git version control.",
      ],
    },
    keyFeatures: {
      es: [
        "Gestión de Pasantías: Vinculación directa entre centros educativos técnicos y empresas.",
        "Control de Materiales: Registro de entradas y salidas de suministros en institutos.",
        "Registros Financieros: Monitoreo presupuestario y balances de centros educativos.",
        "Matrícula Estudiantil: Seguimiento del estatus académico y asignación de prácticas.",
      ],
      en: [
        "Internship Placement: Direct bridging between vocational schools and enterprises.",
        "Material Tracking: Inbound and outbound inventory tracking for educational supplies.",
        "Financial Records: Center-level budget and expense ledger management.",
        "Enrollment Monitoring: Student academic status and apprenticeship assignments.",
      ],
    },
    technicalSpecs: [
      { label: { es: "Backend", en: "Backend" }, value: { es: "Laravel (PHP)", en: "Laravel (PHP)" } },
      { label: { es: "Frontend", en: "Frontend" }, value: { es: "Vue.js", en: "Vue.js" } },
      { label: { es: "Patrón", en: "Pattern" }, value: { es: "Modelo-Vista-Controlador (MVC)", en: "Model-View-Controller (MVC)" } },
      { label: { es: "Base de Datos", en: "Database" }, value: { es: "MySQL", en: "MySQL" } },
    ],
  },
  // ==========================================
  // PROYECTOS PERSONALES (LABS / INNOVATION)
  // ==========================================
  {
    id: "personal-quincena",
    projectType: "personal",
    category: "fullstack",
    image: projectPersonalImg,
    liveUrl: "https://quincena.epena.dev",
    repoUrls: [
      { label: "GitHub Repo", url: "https://github.com/Eliezeruni-env/quincena" },
    ],
    tags: [
      "React 19",
      "TypeScript",
      "Vite",
      "Node.js",
      "SQLite",
      "Electron",
      "Docker",
      "Cloudflare Tunnel",
    ],
    repoPath: "C:\\Users\\pelie\\source\\repos\\MyDev\\Quincena",
    categoryLabel: {
      es: "Proyecto Personal • Full-Stack / Finanzas Personales",
      en: "Personal Project • Full-Stack / Personal Finance",
    },
    title: {
      es: "Quincena — Finanzas Personales por Períodos Quincenales",
      en: "Quincena — Biweekly Personal Finance Platform",
    },
    shortDesc: {
      es: "Aplicación de finanzas personales diseñada para organizar el dinero por períodos quincenales (1–15 y 16–fin de mes) para República Dominicana (RD$). Incluye control de cuentas, presupuestos, metas de ahorro, deudas, pagos recurrentes, lista de deseos, exportación CSV y calculadora de prestaciones laborales (RD y EE. UU.).",
      en: "Personal finance application designed around biweekly pay periods (1–15 and 16–end of month) for the Dominican Republic (RD$). Features account management, budgets, savings goals, debts, recurring bills, wishlist, CSV reporting, SQLite backups, and a labor severance calculator (DR & US).",
    },
    role: {
      es: "Full Stack Engineer & Creator",
      en: "Full Stack Engineer & Creator",
    },
    overview: {
      es: "Quincena es una aplicación de finanzas personales orientada a períodos quincenales (1–15 y 16–fin de mes) para República Dominicana (RD$). Centraliza el control de ingresos, gastos, transferencias entre cuentas, presupuestos, metas de ahorro, deudas, pagos recurrentes y lista de deseos, incorporando además reportes con exportación CSV, respaldos directos en SQLite y una calculadora de prestaciones laborales (RD y EE. UU.). Está construida garantizando precisión contable en centavos enteros y atomicidad en base de datos, desplegada en infraestructura self-hosted con Docker y Cloudflare Tunnel.",
      en: "Quincena is a personal finance application built around biweekly pay cycles (1–15 and 16–end of month) for the Dominican Republic (RD$). It unifies income/expense tracking, account transfers, budgets, savings goals, debt monitoring, recurring payments, and wishlists, alongside CSV report exports, SQLite backups, and a labor benefits/severance calculator (DR & US). Engineered for exact integer-cent accounting precision and database atomicity, deployed on self-hosted infrastructure via Docker and Cloudflare Tunnel.",
    },
    architectureHighlights: {
      es: [
        "Precisión contable en centavos enteros evitando errores de redondeo de punto flotante en balances y transferencias.",
        "Persistencia transaccional con atomicidad en base de datos mediante node:sqlite y respaldos exportables.",
        "Frontend moderno en React 19, TypeScript y Vite con soporte de empaquetado de escritorio en Electron.",
        "Despliegue en producción en servidor propio containerizado con Docker y enrutado de forma segura mediante Cloudflare Tunnel.",
      ],
      en: [
        "Integer-cent accounting precision eliminating floating-point rounding drift across balances and transfers.",
        "Transactional persistence with database atomicity powered by node:sqlite and exportable backups.",
        "Modern React 19, TypeScript, and Vite frontend with Electron desktop packaging support.",
        "Production deployment on self-hosted Docker infrastructure securely exposed via Cloudflare Tunnel.",
      ],
    },
    keyFeatures: {
      es: [
        "Ciclos Quincenales (1–15 y 16–fin de mes): Organización financiera adaptada al flujo salarial de República Dominicana (RD$).",
        "Control Integral de Dinero: Cuentas, ingresos, gastos, transferencias, presupuestos, deudas, metas de ahorro, pagos recurrentes y lista de deseos.",
        "Reportes y Respaldos: Exportación de datos a CSV y generación de respaldos completos de la base de datos SQLite.",
        "Calculadora de Prestaciones Laborales: Estimaciones adaptadas tanto para República Dominicana como para Estados Unidos.",
      ],
      en: [
        "Biweekly Cycles (1–15 & 16–End of Month): Budgeting tailored to Dominican Republic (RD$) payroll schedules.",
        "Complete Money Management: Accounts, income/expenses, transfers, budgets, debts, savings goals, recurring bills, and wishlists.",
        "Reports & Backups: One-click CSV data exports and full SQLite database backup management.",
        "Labor Severance Calculator: Built-in calculations supporting both Dominican Republic and United States rules.",
      ],
    },
    technicalSpecs: [
      {
        label: { es: "Frontend", en: "Frontend" },
        value: { es: "React 19 + TypeScript + Vite + Electron", en: "React 19 + TypeScript + Vite + Electron" },
      },
      {
        label: { es: "Backend & Datos", en: "Backend & Data" },
        value: { es: "Node.js + node:sqlite (precisión en centavos)", en: "Node.js + node:sqlite (integer-cent precision)" },
      },
      {
        label: { es: "Despliegue", en: "Deployment" },
        value: { es: "Docker + Cloudflare Tunnel (Self-Hosted)", en: "Docker + Cloudflare Tunnel (Self-Hosted)" },
      },
      {
        label: { es: "Exportación", en: "Export" },
        value: { es: "Reportes CSV + Respaldo SQLite", en: "CSV Reports + SQLite Backup" },
      },
    ],
  },
  {
    id: "cuadreenv-usm",
    projectType: "personal",
    category: "security",
    image: usmAnalyticsImg,
    gallery: [usmAnalyticsImg, usmRbacImg, usmUsersImg, usmGeoImg],
    repoUrls: [
      { label: "GitHub Repo", url: "https://github.com/Eliezeruni-env/USM" },
    ],
    tags: ["React", "TypeScript", "Vite", "Node.js", "Express", "PostgreSQL", "JWT", "2FA (TOTP)", "SSE", "Docker"],
    repoPath: "C:\\Users\\pelie\\source\\repos\\MyDev\\CuadreEnvUSM",
    categoryLabel: { es: "Proyecto Personal • Plano de Control SaaS", en: "Personal Project • SaaS Control Plane" },
    title: {
      es: "USM — Plataforma de Control Multi-Tenant, Identidad y Suscripciones",
      en: "USM — Multi-Tenant Control Plane, Identity & Subscriptions",
    },
    shortDesc: {
      es: "Panel de control administrativo multi-tenant para el ecosistema SaaS CuadreEnv. Centraliza la gestión de empresas, usuarios, permisos granulares por módulo (RBAC), sesiones en tiempo real, auditoría y planes de suscripción.",
      en: "Multi-tenant SaaS control plane built from scratch for the CuadreEnv ecosystem. Centralizes tenant provisioning, granular module-level RBAC, real-time session governance (JWT, 2FA/TOTP, kill-switch, impersonation), audit logging, and subscription/billing administration.",
    },
    role: { es: "Solution Architect & Full Stack Engineer", en: "Solution Architect & Full Stack Engineer" },
    overview: {
      es: "Sistema administrativo interno (control plane) diseñado desde cero para gobernar todo el ecosistema SaaS de CuadreEnv, permitiendo administrar empresas (tenants), licenciamiento por módulos, seguridad de sesiones y facturación de planes desde una sola consola. Incluye analítica global y recaudación en tiempo real, geolocalización de clientes y terminales activas, matriz masiva RBAC con claims JWT, autenticación 2FA/TOTP (RFC 6238), kill switch de sesiones, impersonación segura para soporte técnico y gestión comercial de suscripciones y prospectos.",
      en: "Internal administrative control plane engineered from scratch to govern the entire CuadreEnv SaaS ecosystem. Centralizes tenant provisioning, module-level licensing, real-time session security, and subscription billing from a unified console. Features live global analytics and revenue metrics, real-time terminal geolocation, a dynamic RBAC matrix with JWT claims inspection, 2FA/TOTP (RFC 6238), remote session kill-switch, safe support impersonation, and automated delinquency tracking.",
    },
    architectureHighlights: {
      es: [
        "Gestión Multi-Tenant y Membresías (UserCompanies) con aislamiento estricto de datos por organización.",
        "RBAC y Permisos Granulares por Módulo: activación y desactivación dinámica de módulos, submódulos y acciones en tiempo real sin necesidad de redeploys.",
        "Seguridad de Sesiones Avanzada: JWT, 2FA/TOTP (RFC 6238) con códigos de recuperación, revocación remota (kill switch), límite de terminales simultáneas por plan e impersonación segura.",
        "Eventos en tiempo real (SSE), analítica global, geolocalización de terminales y despliegue containerizado con Docker.",
      ],
      en: [
        "Multi-Tenant & Membership Governance (UserCompanies) with strict per-organization data isolation.",
        "Dynamic Module-Level RBAC: real-time activation/deactivation of modules, submodules, and actions with zero redeploys.",
        "Hardened Session Security: JWT, 2FA/TOTP (RFC 6238) with recovery codes, remote session kill-switch, per-plan terminal caps, and secure support impersonation.",
        "Real-time Server-Sent Events (SSE), live global analytics, terminal geolocation, and Dockerized deployment.",
      ],
    },
    keyFeatures: {
      es: [
        "Gestión Multi-Tenant y Membresías: Administración centralizada de empresas, usuarios y cuentas (activos, desactivados y eliminados).",
        "Matriz RBAC Dinámica: Control de permisos por rol y presets operativos con inspección de Claims JWT.",
        "Seguridad y Control de Sesiones: 2FA/TOTP, revocación remota de sesiones y control de terminales simultáneas.",
        "Auditoría y Trazabilidad: Registro detallado de cambios de permisos, accesos y gestión de organizaciones.",
        "Gestión Comercial y Suscripciones: Control de planes, registro de pagos, verificación automática de morosidad y seguimiento de prospectos.",
      ],
      en: [
        "Multi-Tenant & User Governance: Centralized administration of companies, accounts, and memberships.",
        "Dynamic RBAC Matrix: Role presets and granular module/action toggles with JWT claims viewer.",
        "Session Security: 2FA/TOTP (RFC 6238), remote session kill-switch, and concurrent terminal limits.",
        "Audit & Traceability: Detailed event logs covering permission changes, account lifecycle, and logins.",
        "Billing & Subscriptions: Plan management, payment tracking, automated delinquency checks, and lead pipeline.",
      ],
    },
    technicalSpecs: [
      { label: { es: "Frontend", en: "Frontend" }, value: { es: "React + TypeScript + Vite", en: "React + TypeScript + Vite" } },
      { label: { es: "Backend", en: "Backend" }, value: { es: "Node.js + Express + SSE", en: "Node.js + Express + SSE" } },
      { label: { es: "Seguridad", en: "Security" }, value: { es: "JWT + 2FA/TOTP (RFC 6238) + RBAC", en: "JWT + 2FA/TOTP (RFC 6238) + RBAC" } },
      { label: { es: "Datos & DevOps", en: "Data & DevOps" }, value: { es: "PostgreSQL + Docker", en: "PostgreSQL + Docker" } },
    ],
  },
  {
    id: "cuadreenv-landing",
    projectType: "personal",
    category: "frontend",
    image: cuadreenvLandingImg,
    liveUrl: "https://cuadreenv-landing.pages.dev/",
    repoUrls: [
      { label: "GitHub Repo", url: "https://github.com/Eliezeruni-env/CuadreEnv-Landing" },
    ],
    tags: ["Vite", "JavaScript", "HTML5", "CSS3", "REST API", "Supabase", "PostgreSQL", "Cloudflare Pages"],
    repoPath: "C:\\Users\\pelie\\source\\repos\\MyDev\\cuadreenv-landing",
    categoryLabel: { es: "Proyecto Personal • Landing Page & Embudo SaaS", en: "Personal Project • SaaS Marketing & Lead Funnel" },
    title: {
      es: "CuadreEnv Landing — Sitio Comercial y Embudo de Captación SaaS",
      en: "CuadreEnv Landing — Commercial Site & SaaS Lead Funnel",
    },
    shortDesc: {
      es: "Sitio web comercial y plataforma de captación de prospectos para el ecosistema SaaS CuadreEnv. Diseño moderno y 100% responsive, con modo claro/oscuro, vistas interactivas del producto y formulario multipaso conectado a API en producción.",
      en: "Commercial marketing site and lead-capture funnel built from scratch for the CuadreEnv SaaS ecosystem. Features interactive product showcases (mini-POS & dashboard previews), light/dark theme switching, full mobile responsiveness, and a multi-step prospect form integrated with the production API and PostgreSQL/Supabase.",
    },
    role: { es: "Frontend Designer & Full Stack Developer", en: "Frontend Designer & Full Stack Developer" },
    overview: {
      es: "Landing page comercial diseñada y desarrollada desde cero para presentar la propuesta de valor de CuadreEnv, demostrar sus módulos de forma interactiva y convertir visitantes en prospectos calificados integrados directamente con el ecosistema backend. Incluye mockups visuales interactivos del punto de venta (mini-POS) y dashboard, comparativas antes/después, modo claro/oscuro y un formulario multipaso conectado a la API en producción y PostgreSQL/Supabase, desplegado en Cloudflare Pages.",
      en: "Commercial landing page engineered from scratch to showcase CuadreEnv's value proposition, demonstrate product modules interactively, and convert visitors into qualified leads directly inside the production backend. Features interactive mini-POS and dashboard previews, before/after workflow comparisons, light/dark themes, and a multi-step prospect form synced with PostgreSQL/Supabase, deployed on Cloudflare Pages.",
    },
    architectureHighlights: {
      es: [
        "Compilación ultrarrápida con Vite y publicación estática de alto rendimiento en Cloudflare Pages.",
        "Integración directa del formulario multipaso con la API REST en producción y PostgreSQL/Supabase.",
        "Soporte completo para tema dual (modo claro y modo oscuro) con contraste consistente y diseño 100% responsive.",
        "Mockups interactivos construidos en frontend sin dependencias pesadas.",
      ],
      en: [
        "Fast Vite bundling with high-performance edge deployment on Cloudflare Pages.",
        "Direct multi-step lead form integration with the production REST API and PostgreSQL/Supabase.",
        "Full dual-theme support (light & dark mode) with consistent contrast across desktop, tablet, and mobile.",
        "Interactive frontend product previews built with clean, lightweight code.",
      ],
    },
    keyFeatures: {
      es: [
        "Presentación Interactiva del Producto: Mockups visuales del mini-POS y dashboard, pestañas por funcionalidad y comparativas antes/después.",
        "Formulario Multipaso de Captación de Leads: Flujo guiado por pasos con validación en cliente y registro en tiempo real.",
        "Experiencia Visual y Tema Dual: Modo claro y oscuro con micro-animaciones y adaptabilidad móvil completa.",
        "Despliegue en Producción: Disponible en vivo en https://cuadreenv-landing.pages.dev/.",
      ],
      en: [
        "Interactive Product Showcase: Visual mini-POS and dashboard mockups, feature tabs, and before/after comparisons.",
        "Multi-Step Lead Capture Funnel: Guided flow with client-side validation and real-time backend persistence.",
        "Dual Theme & Micro-Animations: Polished light/dark switching and responsive layout across devices.",
        "Live Production Deployment: Hosted on Cloudflare Pages at https://cuadreenv-landing.pages.dev/.",
      ],
    },
    technicalSpecs: [
      { label: { es: "Frontend", en: "Frontend" }, value: { es: "Vite + JavaScript + HTML5 + CSS3", en: "Vite + JavaScript + HTML5 + CSS3" } },
      { label: { es: "Integración", en: "Integration" }, value: { es: "REST API + Supabase / PostgreSQL", en: "REST API + Supabase / PostgreSQL" } },
      { label: { es: "Despliegue", en: "Deployment" }, value: { es: "Cloudflare Pages", en: "Cloudflare Pages" } },
      { label: { es: "UX / UI", en: "UX / UI" }, value: { es: "Modo Claro/Oscuro + Formulario Multipaso", en: "Light/Dark Theme + Multi-Step Form" } },
    ],
  },
  {
    id: "personal-projectflow",
    projectType: "personal",
    category: "architecture",
    image: projectflowLoginImg,
    gallery: [projectflowLoginImg, projectflowBoardImg, projectflowDashboardImg],
    liveUrl: "https://tamoenwork.epena.dev",
    tags: [
      "Node.js",
      "Express",
      "TypeScript",
      "React 18",
      "PostgreSQL",
      "Supabase",
      "Tailwind CSS",
      "Docker",
      "Cloudflare Tunnel",
      "Multi-Tenant SaaS",
      "RBAC",
      "Swagger/OpenAPI",
    ],
    repoPath: "C:\\Users\\pelie\\source\\repos\\MyDev\\projectflow",
    repoUrls: [
      { label: "API (Backend)", url: "https://github.com/mrZabala/projectflow-api" },
      { label: "Web App (Frontend)", url: "https://github.com/mrZabala/projectflow-web" },
    ],
    categoryLabel: {
      es: "Proyecto Personal Destacado • SaaS Multi-Tenant B2B",
      en: "Flagship Personal Project • Multi-Tenant B2B SaaS",
    },
    title: {
      es: "TamoEnWork (ProjectFlow) — SaaS Multi-Tenant de Gestión Ágil",
      en: "TamoEnWork (ProjectFlow) — Multi-Tenant Agile Project SaaS",
    },
    shortDesc: {
      es: "SaaS Multi-Tenant de gestión ágil de proyectos (inspirado en Azure DevOps y Linear) para agencias y equipos de desarrollo. Incluye aislamiento multi-empresa, RBAC granular (DENY > ALLOW), dependencias con bloqueo automático, auto-asignación inteligente por capacidad, Autopilot de riesgo de sprints, auditoría inmutable y webhooks Git multi-proveedor.",
      en: "Multi-Tenant B2B Agile project management SaaS (inspired by Azure DevOps and Linear) for agencies and engineering teams. Features 3-layer multi-company isolation, granular RBAC (DENY > ALLOW), recursive dependency blocking, capacity-based Smart Auto-Assign, sprint risk Autopilot, immutable visual-diff auditing, and multi-provider Git webhooks.",
    },
    role: {
      es: "Solution Architect & Full Stack Engineer",
      en: "Solution Architect & Full Stack Engineer",
    },
    overview: {
      es: "ProjectFlow es una plataforma SaaS B2B Multi-Tenant para gestionar múltiples organizaciones, equipos y proyectos ágiles desde una arquitectura desacoplada (API REST + SPA). A diferencia de gestores tradicionales, combina administración de cuotas desde un BackOffice aislado para SUPER_ADMIN con automatización real del flujo de entrega: RBAC granular (DENY > ALLOW), motor de dependencias BLOCKS con detección de ciclos mediante CTE recursivo en PostgreSQL, Smart Auto-Assign por capacidad, Autopilot de predicción de riesgo con Client Pulse Link, importador universal de Backlog (JSON, CSV, XLSX y PDF), auditoría inmutable con diff visual y receptor universal de webhooks Git (GitHub, GitLab, Bitbucket y Azure Repos).",
      en: "ProjectFlow is a B2B Multi-Tenant SaaS platform built to manage multiple organizations, teams, and agile projects via a decoupled REST API + SPA architecture. It combines isolated SUPER_ADMIN BackOffice quota governance with real delivery automation: granular RBAC (DENY > ALLOW), recursive PostgreSQL CTE dependency blocking, capacity-driven Smart Auto-Assign, Sprint risk Autopilot with read-only Client Pulse Links, a universal Backlog importer (JSON, CSV, XLSX, PDF), immutable visual-diff audit logs, and multi-provider Git webhooks (GitHub, GitLab, Bitbucket, Azure Repos).",
    },
    architectureHighlights: {
      es: [
        "Arquitectura Multi-Tenant B2B de 3 capas: BackOffice privado para SUPER_ADMIN separado del portal de clientes (OWNER/EMPLOYEE) con aislamiento en JWT, middleware de tenant y filtrado por company_id.",
        "RBAC Granular y Teams: Matriz de permisos por grupo y equipo con regla DENY > ALLOW y Not set = DENY, delegación de Project Administrators y techo de licencia global (BASIC / STAKEHOLDER).",
        "Motor de Dependencias con Bloqueo Real: Relaciones BLOCKS con detección de ciclos vía CTE recursivo en PostgreSQL (409 Conflict con desbloqueo forzado auditado) y liberación automática al completar predecesoras.",
        "Integraciones Git Multi-Proveedor (Adapter Pattern): Webhooks para GitHub, GitLab, Bitbucket y Azure Repos con validación HMAC-SHA256, secretos cifrados en AES-256-GCM, Smart Linking (#ID, PF-ID) y cierre automático en merge.",
        "Autenticación robusta: JWT + Refresh Tokens en cookies HttpOnly, validación con Zod, Swagger UI (/api-docs) y Axios con cola de refresh automático en 401.",
      ],
      en: [
        "3-Layer B2B Multi-Tenant Architecture: Isolated SUPER_ADMIN BackOffice separate from client portals (OWNER/EMPLOYEE) with JWT isolation, tenant middleware, and strict company_id scoping.",
        "Granular RBAC & Teams: Permission matrix enforcing DENY > ALLOW and Not set = DENY, Project Administrator delegation, and global license ceilings (BASIC / STAKEHOLDER).",
        "Real Blocking Dependency Engine: BLOCKS relationships with PostgreSQL recursive CTE cycle detection (409 Conflict with audited override) and automatic unblocking/notifications on completion.",
        "Multi-Provider Git Webhooks (Adapter Pattern): Supports GitHub, GitLab, Bitbucket, and Azure Repos with HMAC-SHA256 verification, AES-256-GCM encrypted secrets, Smart Linking (#ID, PF-ID), and auto-close on merge.",
        "Hardened Auth & DX: JWT + HttpOnly Refresh Tokens, Zod validation, Swagger UI (/api-docs), and Axios automatic 401 refresh queue.",
      ],
    },
    keyFeatures: {
      es: [
        "Gestión Ágil Adaptativa: Plantillas Scrum, Kanban y Agile, Backlogs nombrados, Sprints, Area Paths jerárquicos, tablero Kanban con Drag & Drop y Work Items de 3 columnas con comentarios y @menciones.",
        "Smart Auto-Assign por Capacidad: Motor parametrizable (OFF / SUGGEST / AUTO) por tareas activas u horas hábiles restantes, excluyendo tareas bloqueadas y priorizando desbloqueos.",
        "Autopilot de Entregas & Client Pulse Link: Predicción de riesgo basada en Cycle Time real, rebalanceo en 1 clic, modo 'Esperando cliente' que pausa el reloj y enlaces públicos con token y expiración.",
        "Importador Universal de Backlog: Flujo en 2 pasos (previsualización con validación por fila → inserción transaccional) compatible con JSON, CSV, Excel (.xlsx) y PDF.",
        "Auditoría Inmutable y Analítica: Registro audit_logs con diff visual (Antes → Después), IP, User-Agent, severidades, Burndown Chart, Cycle/Lead Time y exportación CSV/Excel.",
      ],
      en: [
        "Adaptive Agile Workflows: Scrum, Kanban, and Agile templates, named Backlogs, Sprints, hierarchical Area Paths, Drag & Drop Kanban boards, and 3-column Work Item details with @mentions.",
        "Capacity-Based Smart Auto-Assign: Configurable modes (OFF / SUGGEST / AUTO) by active tasks or remaining sprint hours, skipping blocked tasks and prioritizing unblockers.",
        "Delivery Autopilot & Client Pulse Link: Real Cycle Time sprint risk prediction, 1-click workload rebalancing, 'Waiting on Client' clock pause, and expiring read-only client tokens.",
        "Universal Backlog Importer: 2-step flow (row-level preview validation → transactional insert) supporting JSON, CSV, Excel (.xlsx), and PDF.",
        "Immutable Auditing & Analytics: audit_logs with visual Before → After diff, IP, User-Agent, severity levels, Burndown Charts, Cycle/Lead Time, and CSV/Excel exports.",
      ],
    },
    technicalSpecs: [
      {
        label: { es: "Backend", en: "Backend" },
        value: {
          es: "Node.js + Express + TypeScript + PostgreSQL (Supabase) + Zod + Swagger UI",
          en: "Node.js + Express + TypeScript + PostgreSQL (Supabase) + Zod + Swagger UI",
        },
      },
      {
        label: { es: "Frontend", en: "Frontend" },
        value: {
          es: "React 18 + TypeScript + Vite + Tailwind CSS + Recharts + Axios",
          en: "React 18 + TypeScript + Vite + Tailwind CSS + Recharts + Axios",
        },
      },
      {
        label: { es: "Seguridad & Auth", en: "Security & Auth" },
        value: {
          es: "JWT + Refresh HttpOnly + RBAC (DENY > ALLOW) + HMAC-SHA256 / AES-256-GCM",
          en: "JWT + HttpOnly Refresh + RBAC (DENY > ALLOW) + HMAC-SHA256 / AES-256-GCM",
        },
      },
      {
        label: { es: "Importación & Docs", en: "Import & Docs" },
        value: {
          es: "Multer + SheetJS (xlsx) + pdf-parse + OpenAPI (/api-docs)",
          en: "Multer + SheetJS (xlsx) + pdf-parse + OpenAPI (/api-docs)",
        },
      },
      {
        label: { es: "Despliegue & API", en: "Deployment & API" },
        value: {
          es: "Docker + Cloudflare Tunnel · API: https://api-tamoenwork.epena.dev",
          en: "Docker + Cloudflare Tunnel · API: https://api-tamoenwork.epena.dev",
        },
      },
    ],
  },
  {
    id: "personal-creditflow",
    projectType: "personal",
    category: "fullstack",
    image: projectPersonalImg,
    liveUrl: "https://creditflow.epena.dev",
    tags: [
      ".NET 10",
      "ASP.NET Core Web API",
      "C#",
      "Swagger/OpenAPI",
      "Docker",
      "Cloudflare Tunnel",
      "Arquitectura por Capas",
    ],
    repoPath: "C:\\Users\\pelie\\source\\repos\\MyDev\\CreditFlow",
    repoUrls: [
      { label: "GitHub Repo", url: "https://github.com/mrZabala/CreditFlow" },
    ],
    categoryLabel: { es: "Proyecto Personal • Web App / .NET 10", en: "Personal Project • Web App / .NET 10" },
    title: {
      es: "CreditFlow — Plataforma de Gestión de Créditos",
      en: "CreditFlow — Credit & Financial Processes Platform",
    },
    shortDesc: {
      es: "Aplicación web de gestión de créditos y procesos financieros construida con ASP.NET Core sobre .NET 10 con arquitectura por capas, Swagger/OpenAPI y despliegue en producción sobre infraestructura self-hosted con Docker y Cloudflare Tunnel.",
      en: "Web application for credit and financial workflow management built with ASP.NET Core on .NET 10 using layered architecture, Swagger/OpenAPI, and deployed live on self-hosted infrastructure via Docker and Cloudflare Tunnel.",
    },
    role: { es: "Full Stack & Backend Architect", en: "Full Stack & Backend Architect" },
    overview: {
      es: "CreditFlow es una aplicación web y API REST para la gestión de créditos y procesos financieros construida con ASP.NET Core sobre .NET 10. Utiliza una arquitectura por capas que separa limpiamente la capa web/API, la lógica de negocio y el acceso a datos, facilitando su mantenimiento y escalabilidad. Actualmente se encuentra desplegada en producción sobre infraestructura self-hosted en contenedores Docker con enrutamiento seguro mediante Cloudflare Tunnel bajo el dominio creditflow.epena.dev.",
      en: "CreditFlow is a web application and REST API for managing credits and financial workflows, built with ASP.NET Core on .NET 10. It follows a layered architecture separating web/API endpoints, business logic, and data access for maintainability and scalability. Deployed live in production on self-hosted Docker infrastructure with secure routing through Cloudflare Tunnel at creditflow.epena.dev.",
    },
    architectureHighlights: {
      es: [
        "Arquitectura por capas que separa limpiamente la API, la lógica de negocio y el acceso a datos.",
        "Construida sobre .NET 10 y ASP.NET Core en C# con documentación Swagger / OpenAPI.",
        "Despliegue en producción sobre infraestructura self-hosted con Docker y enrutamiento seguro vía Cloudflare Tunnel.",
        "Validación continua mediante compilación, pruebas y control de versiones con Git.",
      ],
      en: [
        "Layered architecture cleanly separating API, business logic, and data access responsibilities.",
        "Engineered on .NET 10 and ASP.NET Core using C# with Swagger / OpenAPI documentation.",
        "Production deployment on self-hosted Docker infrastructure routed securely via Cloudflare Tunnel.",
        "Validated through clean builds, automated testing, and structured Git workflows.",
      ],
    },
    keyFeatures: {
      es: [
        "Gestión de Créditos y Procesos Financieros: Flujos y endpoints estructurados en producción.",
        "Separación de Responsabilidades: Capas desacopladas listas para escalar e integrar nuevos clientes.",
        "Documentación Swagger/OpenAPI: Exploración y prueba interactiva de contratos REST.",
        "Despliegue Self-Hosted en Vivo: Expuesta públicamente de forma segura en https://creditflow.epena.dev.",
      ],
      en: [
        "Credit & Financial Workflow Management: Structured production endpoints and operations.",
        "Separation of Concerns: Decoupled layers ready to scale and serve additional clients.",
        "Swagger/OpenAPI Documentation: Interactive exploration and testing of REST contracts.",
        "Live Self-Hosted Deployment: Publicly accessible with zero-trust routing at https://creditflow.epena.dev.",
      ],
    },
    technicalSpecs: [
      { label: { es: "Framework", en: "Framework" }, value: { es: ".NET 10 + ASP.NET Core (C#)", en: ".NET 10 + ASP.NET Core (C#)" } },
      { label: { es: "Arquitectura", en: "Architecture" }, value: { es: "Arquitectura por Capas + Swagger/OpenAPI", en: "Layered Architecture + Swagger/OpenAPI" } },
      { label: { es: "Despliegue", en: "Deployment" }, value: { es: "Docker + Cloudflare Tunnel (Self-Hosted)", en: "Docker + Cloudflare Tunnel (Self-Hosted)" } },
      { label: { es: "Estado", en: "Status" }, value: { es: "En Producción (Live)", en: "Live in Production" } },
    ],
  },
  {
    id: "personal-fastapi-learn",
    projectType: "personal",
    status: "api-ready",
    category: "backend",
    image: projectSelfHostedApiImg,
    tags: [
      "Python 3.12",
      "FastAPI",
      "SQLAlchemy",
      "Alembic",
      "PostgreSQL",
      "Pydantic",
      "OMDb API",
      "Docker",
    ],
    repoPath: "C:\\Users\\pelie\\source\\repos\\MyDev\\fastApi-Learn",
    categoryLabel: {
      es: "Proyecto Personal • Backend / API REST",
      en: "Personal Project • Backend / REST API",
    },
    title: {
      es: "fastApi-Learn (Movies API) — API REST de Gestión de Películas",
      en: "fastApi-Learn (Movies API) — Movie Management REST API",
    },
    shortDesc: {
      es: "API REST de gestión de películas desarrollada en FastAPI (Python 3.12) con arquitectura por capas (controladores, servicios, repositorios y esquemas Pydantic), integración con OMDb API, migraciones con Alembic y persistencia en PostgreSQL.",
      en: "Movie management REST API built with FastAPI (Python 3.12) following a layered architecture (controllers, services, repositories, and Pydantic schemas), OMDb API integration, Alembic migrations, and PostgreSQL persistence.",
    },
    role: {
      es: "Backend Developer · Self-Hosted API",
      en: "Backend Developer · Self-Hosted API",
    },
    overview: {
      es: "fastApi-Learn es una API REST para gestión de películas construida con Python 3.12 y FastAPI siguiendo una arquitectura por capas bien definida (controladores, servicios, repositorios y modelos/esquemas Pydantic). Integra consultas externas con la API de OMDb para enriquecer el catálogo cinematográfico, administra la evolución del esquema mediante migraciones con Alembic y persiste datos en PostgreSQL dentro de un entorno containerizado con Docker en infraestructura self-hosted.",
      en: "fastApi-Learn is a movie management REST API engineered with Python 3.12 and FastAPI using a clean layered architecture (controllers, services, repositories, and Pydantic schemas). It integrates external lookups against the OMDb API to enrich film metadata, manages relational schema evolution via Alembic migrations, and persists data in PostgreSQL inside a Dockerized self-hosted environment.",
    },
    architectureHighlights: {
      es: [
        "Arquitectura por capas (controladores, servicios, repositorios y esquemas Pydantic) que garantiza bajo acoplamiento y alta testabilidad.",
        "Integración externa con la API de OMDb para consulta y enriquecimiento de metadatos de películas.",
        "Persistencia relacional en PostgreSQL gestionada con SQLAlchemy ORM y migraciones versionadas con Alembic.",
        "Documentación interactiva OpenAPI / Swagger generada automáticamente por FastAPI y ejecución containerizada con Docker.",
      ],
      en: [
        "Layered architecture (controllers, services, repositories, and Pydantic schemas) ensuring low coupling and high testability.",
        "External OMDb API integration for querying and enriching movie metadata.",
        "Relational persistence in PostgreSQL powered by SQLAlchemy ORM and versioned Alembic migrations.",
        "Auto-generated OpenAPI / Swagger interactive docs via FastAPI, deployed in Docker containers on self-hosted infrastructure.",
      ],
    },
    keyFeatures: {
      es: [
        "CRUD Completo de Películas: Endpoints REST validados con esquemas estrictos de Pydantic.",
        "Integración con OMDb API: Consulta y sincronización de información externa de títulos cinematográficos.",
        "Migraciones Controladas: Evolución segura de la base de datos PostgreSQL mediante Alembic.",
        "Servicio Backend Self-Hosted: Desplegado en infraestructura privada Docker sin exposición de dominio público.",
      ],
      en: [
        "Complete Movies CRUD: REST endpoints validated with strict Pydantic request/response schemas.",
        "OMDb API Integration: External lookup and enrichment of movie catalog details.",
        "Controlled Migrations: Safe PostgreSQL schema evolution managed with Alembic.",
        "Self-Hosted Backend Service: Deployed on private Docker infrastructure without public web exposure.",
      ],
    },
    technicalSpecs: [
      {
        label: { es: "Framework", en: "Framework" },
        value: { es: "Python 3.12 + FastAPI + Pydantic", en: "Python 3.12 + FastAPI + Pydantic" },
      },
      {
        label: { es: "Persistencia", en: "Persistence" },
        value: { es: "SQLAlchemy + Alembic + PostgreSQL", en: "SQLAlchemy + Alembic + PostgreSQL" },
      },
      {
        label: { es: "Integración", en: "Integration" },
        value: { es: "OMDb API + OpenAPI / Swagger", en: "OMDb API + OpenAPI / Swagger" },
      },
      {
        label: { es: "Despliegue", en: "Deployment" },
        value: { es: "Self-Hosted API (Docker · Red Privada)", en: "Self-Hosted API (Docker · Private Network)" },
      },
    ],
  },
  {
    id: "personal-lab-datos-devops",
    projectType: "personal",
    status: "api-ready",
    category: "backend",
    image: projectPersonalImg,
    repoUrls: [
      { label: "GitHub Repo", url: "https://github.com/mrZabala/lab-datos-devops" },
    ],
    tags: ["Docker", "PostgreSQL", "DevOps", "Self-Hosted", "Data Engineering"],
    repoPath: "C:\\Users\\pelie\\source\\repos\\MyDev\\lab-datos-devops",
    categoryLabel: {
      es: "Proyecto Personal • Datos & DevOps (Self-Hosted)",
      en: "Personal Project • Data & DevOps (Self-Hosted)",
    },
    title: {
      es: "LabDatos-Devops — Laboratorio de Datos e Infraestructura Docker",
      en: "LabDatos-Devops — Data & Docker Infrastructure Lab",
    },
    shortDesc: {
      es: "Entorno de laboratorio de datos y prácticas DevOps desplegado en infraestructura self-hosted con contenedores Docker y persistencia dedicada en PostgreSQL sobre red interna.",
      en: "Data engineering and DevOps practice environment deployed on self-hosted infrastructure using Docker containers and dedicated PostgreSQL persistence over a private network.",
    },
    role: {
      es: "DevOps & Backend Developer",
      en: "DevOps & Backend Developer",
    },
    overview: {
      es: "LabDatos-Devops es un proyecto personal enfocado en experimentación de datos, persistencia relacional y despliegue containerizado con Docker. Opera en infraestructura propia (self-hosted) dentro de red interna con una instancia dedicada de PostgreSQL, priorizando reproducibilidad de entornos y buenas prácticas de infraestructura.",
      en: "LabDatos-Devops is a personal project focused on data experimentation, relational persistence, and containerized deployment with Docker. It runs on self-hosted infrastructure over a private network with a dedicated PostgreSQL instance, prioritizing reproducible environments and clean infrastructure practices.",
    },
    architectureHighlights: {
      es: [
        "Orquestación reproducible mediante contenedores Docker en infraestructura self-hosted.",
        "Instancia dedicada de PostgreSQL aislada en red privada sin exposición directa a Internet.",
        "Estructura orientada a flujos de datos, pruebas de persistencia y prácticas DevOps.",
      ],
      en: [
        "Reproducible container orchestration using Docker on self-hosted infrastructure.",
        "Dedicated PostgreSQL instance isolated on a private network without direct public exposure.",
        "Designed for data workflows, persistence testing, and DevOps engineering practices.",
      ],
    },
    keyFeatures: {
      es: [
        "Infraestructura Containerizada: Despliegue aislado y portable mediante Docker.",
        "Persistencia en PostgreSQL: Base de datos relacional dedicada para laboratorio de datos.",
        "Entorno Self-Hosted Privado: Operación segura en red interna con repositorio en GitHub.",
      ],
      en: [
        "Containerized Infrastructure: Isolated, portable deployment powered by Docker.",
        "PostgreSQL Persistence: Dedicated relational database for data lab workloads.",
        "Private Self-Hosted Environment: Secure internal network operation with GitHub repository.",
      ],
    },
    technicalSpecs: [
      {
        label: { es: "Infraestructura", en: "Infrastructure" },
        value: { es: "Docker (Self-Hosted · Red Privada)", en: "Docker (Self-Hosted · Private Network)" },
      },
      {
        label: { es: "Base de Datos", en: "Database" },
        value: { es: "PostgreSQL Dedicado", en: "Dedicated PostgreSQL" },
      },
      {
        label: { es: "Categoría", en: "Category" },
        value: { es: "Laboratorio de Datos & DevOps", en: "Data & DevOps Lab" },
      },
    ],
  },
  {
    id: "ecoruta-rd",
    projectType: "personal",
    category: "fullstack",
    image: ecoruta1Img,
    gallery: [
      ecoruta1Img,
      ecoruta2Img,
      ecoruta3Img,
      ecoruta4Img,
      ecoruta5Img,
      ecoruta6Img,
      ecoruta7Img,
      ecoruta8Img,
    ],
    liveUrl: "https://ecoruta-rd.pages.dev/",
    repoUrls: [
      { label: "GitHub Repo", url: "https://github.com/Eliezeruni-env/EcoRuta-RD" },
    ],
    tags: ["HTML5", "CSS3", "JavaScript ES Modules", "LocalStorage", "IoT Simulator", "Haversine", "CSV Export"],
    repoPath: "C:\\Users\\pelie\\source\\repos\\MyDev\\EcoRutaRD",
    categoryLabel: { es: "Proyecto Personal • Gestión Inteligente de Residuos", en: "Personal Project • Smart Waste Management" },
    title: {
      es: "EcoRuta RD — Plataforma interactiva para la gestión inteligente de residuos",
      en: "EcoRuta RD — Interactive Smart Waste Management Platform",
    },
    shortDesc: {
      es: "Plataforma web interactiva orientada a la gestión inteligente de residuos plásticos en República Dominicana. Simula contenedores inteligentes, monitoreo IoT, clasificación de materiales, mapa interactivo y optimización de rutas sin dependencias externas.",
      en: "Interactive web platform for smart plastic waste management in the Dominican Republic. Simulates smart containers, IoT monitoring, material classification, interactive territorial map, and route optimization with zero external dependencies.",
    },
    role: { es: "Frontend Designer & Simulator Architect", en: "Frontend Designer & Simulator Architect" },
    overview: {
      es: "Desarrollé EcoRuta RD, una plataforma web interactiva orientada a la gestión inteligente de residuos plásticos en República Dominicana. El proyecto simula un ecosistema de contenedores inteligentes, monitoreo IoT, clasificación de materiales y optimización de rutas de recolección. Utilicé HTML, CSS y JavaScript ES Modules para crear una interfaz responsive sin dependencias externas, implementando persistencia con LocalStorage, cálculo de rutas, gestión de contenedores, alertas, indicadores ambientales y exportación de reportes en CSV. Aunque los sensores, el reconocimiento de materiales y las rutas son simulados, la aplicación reproduce fielmente el flujo operativo real: detectar, analizar, optimizar, recolectar y clasificar. Mi aporte principal: diseño de la interfaz, programación de la lógica del simulador, arquitectura modular y desarrollo de una experiencia completa y demostrable desde el navegador.",
      en: "Built EcoRuta RD, an interactive web platform for smart plastic waste management in the Dominican Republic. It simulates an ecosystem of smart containers, IoT monitoring, material classification, and collection route optimization. Engineered using pure HTML, CSS, and JavaScript ES Modules with zero external dependencies, featuring LocalStorage persistence, route calculation, container management, alerts, environmental KPIs, and CSV report exports. While sensors, material recognition, and routes are simulated, it faithfully reproduces the real operational lifecycle: detect, analyze, optimize, collect, and classify.",
    },
    architectureHighlights: {
      es: [
        "Interfaz responsive construida con HTML5, CSS3 y JavaScript ES Modules sin dependencias externas.",
        "Arquitectura modular de lógica de simulación y estado persistente en LocalStorage.",
        "Optimización de rutas mediante algoritmo del vecino más cercano y cálculo geográfico con la fórmula de Haversine.",
        "Experiencia interactiva 100% demostrable desde el navegador, desplegada en Cloudflare Pages (ecoruta-rd.pages.dev).",
      ],
      en: [
        "Responsive UI built with pure HTML5, CSS3, and JavaScript ES Modules with zero external dependencies.",
        "Modular simulator logic architecture with browser LocalStorage state persistence.",
        "Route optimization powered by nearest-neighbor heuristics and Haversine geographic distance calculation.",
        "Fully demonstrable in-browser experience deployed live on Cloudflare Pages (ecoruta-rd.pages.dev).",
      ],
    },
    keyFeatures: {
      es: [
        "Dashboard Territorial & Mapa Interactivo: Visualización de niveles de llenado, contenedores prioritarios y demostraciones guiadas.",
        "Monitoreo IoT & Contenedores Inteligentes: Gestión de contenedores, lectura simulada de sensores ultrasónicos y celdas de carga.",
        "Rutas Inteligentes & Alertas: Comparación entre ruta tradicional vs. optimizada, tiempos estimados y control de recolecciones.",
        "Indicadores Ambientales & Reportes CSV: Clasificación de residuos plásticos y exportación directa de reportes operativos.",
      ],
      en: [
        "Territorial Dashboard & Interactive Map: Fill-level visualization, priority bins, and guided interactive demos.",
        "IoT Monitoring & Smart Bins: Container management with simulated ultrasonic fill sensors and load cells.",
        "Smart Routes & Alerts: Traditional vs. optimized route comparison, ETA estimation, and collection completion controls.",
        "Environmental KPIs & CSV Exports: Plastic material classification and direct operational CSV report downloads.",
      ],
    },
    technicalSpecs: [
      { label: { es: "Frontend", en: "Frontend" }, value: { es: "HTML5 + CSS3 + JavaScript ES Modules (Zero Dependencies)", en: "HTML5 + CSS3 + JavaScript ES Modules (Zero Dependencies)" } },
      { label: { es: "Persistencia", en: "Persistence" }, value: { es: "Browser LocalStorage + Exportación CSV", en: "Browser LocalStorage + CSV Export" } },
      { label: { es: "Algoritmos", en: "Algorithms" }, value: { es: "Vecino más cercano + Fórmula de Haversine", en: "Nearest Neighbor + Haversine Formula" } },
      { label: { es: "Aporte Principal", en: "Core Contribution" }, value: { es: "Diseño UI, lógica del simulador y arquitectura modular", en: "UI design, simulator logic & modular architecture" } },
    ],
  },
  {
    id: "cuadreenv-ecosystem",
    projectType: "personal",
    category: "architecture",
    image: cuadreenvEcoImg,
    liveUrl: "https://cuadreenv.epena.dev/#/login",
    demoAccess: {
      url: "https://cuadreenv.epena.dev/#/login",
      companyRnc: "1-01-77777-7",
      accounts: [
        {
          role: { es: "Administrador (acceso completo)", en: "Admin (full access)" },
          email: "admin.demo@colmadoelexito.com",
          password: "DemoAdmin2026!",
        },
        {
          role: { es: "Cajero (roles / RBAC)", en: "Cashier (RBAC roles)" },
          email: "cajero.demo@colmadoelexito.com",
          password: "DemoCajero2026!",
        },
      ],
      quickTip: {
        es: "Catálogo precargado en Almacén Principal. Para facturar en POS (NCF B01/B02 o sin comprobante), abre primero una sesión en Caja y prueba el cierre/arqueo.",
        en: "Catalog preloaded in Main Warehouse. To test POS invoicing (NCF B01/B02 or receipt), open a Cash Register session first and try drawer closing.",
      },
    },
    repoUrls: [
      { label: "API (Backend)", url: "https://github.com/Eliezeruni-env/CuadreEnv-Api" },
      { label: "Web App (Frontend)", url: "https://github.com/Eliezeruni-env/CuadreEnv-Web" },
    ],
    tags: ["Enterprise Architecture", "Angular 21", ".NET 10 Onion", "React 18 USM", "PostgreSQL", "PWA", "POS"],
    repoPath: "C:\\Users\\pelie\\source\\repos\\MyDev\\cuadreEnv",
    categoryLabel: { es: "Proyecto Personal Destacado • Ecosistema CuadreEnv", en: "Flagship Personal Project • CuadreEnv Ecosystem" },
    title: {
      es: "Ecosistema CuadreEnv — ERP, POS & User Management",
      en: "CuadreEnv Ecosystem — ERP, POS & User Management",
    },
    shortDesc: {
      es: "Ecosistema integral que unifica venta en mostrador (Angular 21/PWA), facturación DGII, inventario FEFO y motor contable transaccional (.NET 10 Onion) con gobierno de usuarios y suscripciones.",
      en: "Unified ecosystem integrating retail checkout (Angular 21/PWA), DGII invoicing, FEFO inventory, and a transactional financial engine (.NET 10 Onion) with user and subscription governance.",
    },
    role: { es: "Solution Architect & Full Stack Engineer", en: "Solution Architect & Full Stack Engineer" },
    overview: {
      es: "Plataforma SaaS multi-tenant para POS web/móvil con lector de códigos de barras, facturación DGII (NCF, ITBIS, notas de crédito), inventario multialmacén con lotes/vencimientos FEFO, arqueo ciego de caja y agenda pública de citas. El backend usa .NET 10, ASP.NET Core, EF Core 10 y PostgreSQL; Angular 21 proporciona una PWA desplegada con CI/CD.",
      en: "Multi-tenant SaaS platform for web/mobile POS with barcode scanning, DGII invoicing (NCF, ITBIS, credit notes), multi-warehouse FEFO inventory, blind cash reconciliation, and public appointment booking. The backend uses .NET 10, ASP.NET Core, EF Core 10, and PostgreSQL; Angular 21 delivers a deployable PWA.",
    },
    architectureHighlights: {
      es: [
        "Integración entre Frontend Angular, Frontend React y Backend .NET Onion.",
        "Idempotencia garantizada en cobros y sesiones concurrentes de arqueo de caja.",
        "Control de accesos con tokens JWT y migración de auditoría en base de datos.",
      ],
      en: [
        "Full integration between Angular POS, React USM, and .NET Onion backend.",
        "Guaranteed transaction idempotency and concurrent drawer session balancing.",
        "Multi-tenant JWT security with database session audit migrations.",
      ],
    },
    keyFeatures: {
      es: [
        "Terminal POS en Mostrador: Venta ágil, devoluciones y tickets en espera.",
        "Arqueo de Caja en Vivo: Control inmutable de entradas/salidas y recibos impresos.",
        "Gobierno de Usuarios: Asignación de roles, activación/suspensión y auditoría de accesos.",
      ],
      en: [
        "Counter POS Terminal: Rapid sales, returns, and parking orders.",
        "Live Drawer Balancing: Immutable cash movement tracking with printed receipts.",
        "User Governance: Role assignment, account activation, and login auditing.",
      ],
    },
    technicalSpecs: [
      { label: { es: "Stack Completo", en: "Full Stack" }, value: { es: "Angular 21 + React 18 + .NET 8 + Express", en: "Angular 21 + React 18 + .NET 8 + Express" } },
      { label: { es: "Persistencia", en: "Database" }, value: { es: "Microsoft SQL Server", en: "Microsoft SQL Server" } },
      { label: { es: "Arquitectura", en: "Architecture" }, value: { es: "Onion 4-Tier + Microservicios", en: "4-Tier Onion + Microservices" } },
    ],
  },
  {
    id: "personal-micualtoenv",
    projectType: "personal",
    category: "fullstack",
    image: projectPersonalImg,
    liveUrl: "https://micualto.epena.dev",
    tags: [
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Docker",
      "Recharts",
      "Zustand",
      "React Query",
      "JWT",
      "Argon2",
      "Zod",
      "Swagger",
    ],
    repoPath: "C:\\Users\\pelie\\source\\repos\\MyDev\\MiCualtoEnv",
    repoUrls: [
      { label: "API (Backend)", url: "https://github.com/Eliezeruni-env/MiCualtoEnv-Api" },
      { label: "Web App (Frontend)", url: "https://github.com/Eliezeruni-env/MiCualtoEnv-Web" },
    ],
    categoryLabel: {
      es: "Proyecto Personal • Full-Stack / Finanzas Personales",
      en: "Personal Project • Full-Stack / Personal Finance",
    },
    title: {
      es: "MiCualto — Plataforma Full-Stack de Finanzas Personales",
      en: "MiCualto — Full-Stack Personal Finance Platform",
    },
    shortDesc: {
      es: "Plataforma full-stack de gestión financiera con arquitectura cliente-servidor. Frontend en React 18, Tailwind CSS y Recharts (Zustand / React Query) conectado a una API REST en Express + Prisma ORM + PostgreSQL con autenticación JWT/Argon2, Zod y Swagger.",
      en: "Full-stack personal finance platform with client-server architecture. React 18, Tailwind CSS, and Recharts frontend (Zustand / React Query) powered by an Express + Prisma ORM + PostgreSQL REST API featuring JWT/Argon2 auth, Zod validation, and Swagger docs.",
    },
    role: { es: "Full Stack Creator", en: "Full Stack Creator" },
    overview: {
      es: "MiCualto es una plataforma full-stack de gestión financiera con arquitectura cliente-servidor desacoplada (MiCualtoEnv-Web y MiCualtoEnv-Api). Ofrece un frontend moderno en React 18 + Vite + Tailwind CSS con gráficos interactivos en Recharts y manejo de estado con Zustand y React Query, respaldado por una API REST en Node.js + Express + TypeScript documentada con Swagger, autenticación robusta con JWT y hashing Argon2, validación estricta con Zod y persistencia en PostgreSQL mediante Prisma ORM, desplegada con Docker y Cloudflare Tunnel.",
      en: "MiCualto is a full-stack personal finance management platform built with a decoupled client-server architecture (MiCualtoEnv-Web & MiCualtoEnv-Api). It features a modern React 18 + Vite + Tailwind CSS frontend with interactive Recharts visualizations and Zustand/React Query state management, backed by a Swagger-documented Node.js + Express + TypeScript REST API using JWT + Argon2 authentication, Zod validation, and PostgreSQL persistence via Prisma ORM, deployed with Docker and Cloudflare Tunnel.",
    },
    architectureHighlights: {
      es: [
        "Arquitectura cliente-servidor desacoplada en contenedores Docker y expuesta en producción en micualto.epena.dev.",
        "Autenticación y seguridad endurecida mediante JWT, hashing de contraseñas con Argon2 y validación de esquemas con Zod.",
        "Persistencia relacional tipada en PostgreSQL dedicada mediante Prisma ORM y documentación interactiva Swagger.",
        "Frontend reactivo en React 18, TypeScript y Tailwind CSS con gestión de estado mediante Zustand y caché de servidor con React Query.",
      ],
      en: [
        "Decoupled client-server architecture running in Docker containers and live in production at micualto.epena.dev.",
        "Hardened authentication and security using JWT, Argon2 password hashing, and strict Zod schema validation.",
        "Type-safe relational persistence on dedicated PostgreSQL with Prisma ORM and interactive Swagger documentation.",
        "Reactive React 18, TypeScript, and Tailwind CSS frontend using Zustand for client state and React Query for server caching.",
      ],
    },
    keyFeatures: {
      es: [
        "Gestión Financiera Personal: Control estructurado de ingresos, gastos, categorías y balances en tiempo real.",
        "Analítica Visual Interactiva: Gráficos financieros y resúmenes dinámicos construidos con Recharts.",
        "API REST Documentada: Contratos claros y verificables mediante Swagger UI con validación Zod.",
        "Seguridad de Grado Producción: Sesiones JWT y protección de credenciales con Argon2 sobre PostgreSQL.",
      ],
      en: [
        "Personal Finance Management: Structured tracking of income, expenses, categories, and real-time balances.",
        "Interactive Visual Analytics: Financial charts and dynamic summaries built with Recharts.",
        "Documented REST API: Clear, testable API contracts via Swagger UI with Zod payload validation.",
        "Production-Grade Security: JWT sessions and Argon2 credential hashing backed by PostgreSQL.",
      ],
    },
    technicalSpecs: [
      {
        label: { es: "Frontend", en: "Frontend" },
        value: { es: "React 18 + TypeScript + Vite + Tailwind CSS + Recharts + Zustand/React Query", en: "React 18 + TypeScript + Vite + Tailwind CSS + Recharts + Zustand/React Query" },
      },
      {
        label: { es: "Backend", en: "Backend" },
        value: { es: "Node.js + Express + TypeScript + Zod + Swagger", en: "Node.js + Express + TypeScript + Zod + Swagger" },
      },
      {
        label: { es: "Datos & Seguridad", en: "Data & Security" },
        value: { es: "Prisma ORM + PostgreSQL + JWT + Argon2", en: "Prisma ORM + PostgreSQL + JWT + Argon2" },
      },
      {
        label: { es: "Despliegue", en: "Deployment" },
        value: { es: "Docker + Cloudflare Tunnel (Self-Hosted)", en: "Docker + Cloudflare Tunnel (Self-Hosted)" },
      },
    ],
  },
  {
    id: "personal-franchelyzcm",
    projectType: "personal",
    category: "fullstack",
    image: franchelyzcmImg,
    tags: ["Landing Page", "JavaScript", "HTML5", "SCSS / CSS3", "i18n Multi-Idioma", "WhatsApp API", "Responsive Web"],
    repoPath: "C:\\Users\\pelie\\source\\repos\\MyDev\\franchelyzcm",
    liveUrl: "https://franchelyzcm.epena.dev/#portafolio",
    repoUrls: [
      { label: "GitHub Repo", url: "https://github.com/Eliezeruni-env/franchelyZcm" },
    ],
    categoryLabel: { es: "Proyecto Personal • Landing Page & Portafolio Web", en: "Personal Project • Landing Page & Web Portfolio" },
    title: {
      es: "Franchely Zabala — Portafolio Profesional & Sitio Web",
      en: "Franchely Zabala — Professional Portfolio & Web Showcase",
    },
    shortDesc: {
      es: "Sitio web y portafolio profesional para Community Manager y creadora de contenido con diseño editorial premium, feed interactivo estilo Instagram, soporte bilingüe (ES/EN) y cotizaciones directas vía WhatsApp.",
      en: "Professional portfolio and landing page for a Community Manager and Content Creator featuring premium editorial aesthetics, interactive Instagram feed mockup, bilingual support (ES/EN), and WhatsApp API integration.",
    },
    role: { es: "Frontend Designer & Web Developer", en: "Frontend Designer & Web Developer" },
    overview: {
      es: "Diseño y desarrollo integral del sitio web profesional y portafolio interactivo para Franchely Zabala (Community Manager & Creative Content). La plataforma está optimizada para transmitir una identidad de marca sofisticada, moderna y confiable, incorporando un mockup interactivo de iPhone con feed de Instagram dinámico, selector bilingüe de idiomas (Español / Inglés) con persistencia de preferencias, catálogo de servicios detallados, galería de proyectos con modal de testimonios y un formulario de contacto inteligente que estructura automáticamente la solicitud del cliente para abrir una conversación directa en la API de WhatsApp.",
      en: "End-to-end design and engineering of the professional portfolio website for Franchely Zabala (Community Manager & Creative Content). Crafted to express an elegant, modern brand identity, featuring an interactive iPhone Instagram feed simulator, full bilingual localization (Spanish / English) with preference persistence, comprehensive services catalog, project showcases with testimonial modals, and an automated inquiry form that formats requests directly for the WhatsApp API.",
    },
    architectureHighlights: {
      es: [
        "Estructura semántica HTML5 y estilos CSS modernos con paleta armónica en lavanda, violeta y verde esmeralda.",
        "Sistema de internacionalización (i18n) en Vanilla JavaScript que conmuta fluidamente entre Español e Inglés con persistencia en localStorage.",
        "Integración con WhatsApp API que formatea los campos del formulario de cotización en mensajes estructurados instantáneos.",
        "Simulador interactivo de feed de Instagram en vista mobile adaptado a la estética de marca personal.",
        "Despliegue y configuración en producción bajo subdominio propio (https://franchelyzcm.epena.dev).",
      ],
      en: [
        "Semantic HTML5 architecture and modern CSS featuring curated lavender, purple, and emerald color palettes.",
        "Client-side internationalization (i18n) engine in Vanilla JavaScript switching smoothly between Spanish and English with localStorage persistence.",
        "WhatsApp API integration formatting customer inquiry fields into instant customized messaging templates.",
        "Interactive mobile Instagram feed simulator matching personal brand guidelines and visual assets.",
        "Production deployment and domain configuration under custom subdomain (https://franchelyzcm.epena.dev).",
      ],
    },
    keyFeatures: {
      es: [
        "Hero Interactivo con Maqueta Móvil: Visualización de perfil social, métricas y botón flotante de WhatsApp.",
        "Catálogo de Servicios: Tarjetas modulares de gestión de RRSS, fotografía, papelería creativa, asistencia y auditorías.",
        "Sección Portafolio & Casos Reales: Exhibición de identidades visuales como Mug Studio y marcas aliadas.",
        "Formulario de Contacto & Cotizador: Selección de servicios con enlace directo a WhatsApp y atención 24/7.",
        "Soporte Bilingüe ES/EN: Conmutador dinámico de idioma accesible en la barra de navegación.",
      ],
      en: [
        "Interactive Hero with Mobile Mockup: Showcase of social profile, metrics, and floating WhatsApp contact button.",
        "Services Catalog: Modular cards for social media management, photography, creative stationery, and profile audits.",
        "Portfolio & Case Studies: Showcase of visual branding projects such as Mug Studio and partner brands.",
        "Smart Contact & Inquiry Form: Service selector with instant WhatsApp API forwarding.",
        "Bilingual Localization (ES/EN): Dynamic navigation language switcher with instant rendering.",
      ],
    },
    technicalSpecs: [
      { label: { es: "Tipo de Proyecto", en: "Project Type" }, value: { es: "Landing Page & Portafolio Web", en: "Landing Page & Web Portfolio" } },
      { label: { es: "Tecnologías Frontend", en: "Frontend Technologies" }, value: { es: "HTML5 + SCSS/CSS3 + Vanilla JS", en: "HTML5 + SCSS/CSS3 + Vanilla JS" } },
      { label: { es: "Internacionalización", en: "Localization" }, value: { es: "i18n Bilingüe (Español / Inglés)", en: "Bilingual i18n (Spanish / English)" } },
      { label: { es: "Integraciones", en: "Integrations" }, value: { es: "WhatsApp API + Web Hosting", en: "WhatsApp API + Web Hosting" } },
      { label: { es: "Enlace en Vivo", en: "Live URL" }, value: { es: "franchelyzcm.epena.dev", en: "franchelyzcm.epena.dev" } },
    ],
  },
  {
    id: "personal-filmradar",
    projectType: "upcoming",
    status: "queued",
    category: "fullstack",
    image: projectQueuedImg,
    tags: ["En Cola", "FastAPI", "Angular", "Python", "TypeScript", "REST API"],
    repoPath: "C:\\Users\\pelie\\source\\repos\\FilmRadar",
    categoryLabel: { es: "En Cola • Proyecto Personal Futuro", en: "Queued • Upcoming Personal Project" },
    title: {
      es: "FilmRadar — Explorador Cinematográfico & Recomendaciones",
      en: "FilmRadar — Movie Discovery & Recommendation Hub",
    },
    shortDesc: {
      es: "Aún no iniciado — En nuestra cola de proyectos personales para desarrollar en el futuro. Concebido como una plataforma interactiva de descubrimiento cinematográfico con Angular y FastAPI.",
      en: "Not started yet — Currently in our personal projects queue for future development. Planned as an interactive movie discovery platform powered by Angular and FastAPI.",
    },
    role: { es: "En Cola · Próximamente", en: "Queued · Coming Soon" },
    overview: {
      es: "Este proyecto aún no ha sido iniciado; actualmente se encuentra en nuestra cola de trabajos personales para comenzarlo en el futuro. Está proyectado como una plataforma cinematográfica interactiva que combinará una interfaz moderna en Angular con un microservicio backend en FastAPI (Python) para buscar y filtrar películas, consultar fichas técnicas y organizar listas de favoritos.",
      en: "This project has not been started yet; it is currently in our personal projects queue to be kicked off in the future. It is envisioned as an interactive movie exploration web app combining an Angular SPA with a Python FastAPI backend microservice to search films, view full cast/director details, and curate favorite watchlists.",
    },
    architectureHighlights: {
      es: [
        "Arquitectura planificada: microservicio asíncrono en FastAPI (ASGI) con validación de esquemas mediante Pydantic.",
        "Frontend modular proyectado en Angular con arquitectura basada en componentes y tipado estricto.",
        "Consumo planificado de APIs externas de cine con debounce dinámico y caché de respuestas.",
        "Documentación interactiva de endpoints con Swagger / OpenAPI.",
      ],
      en: [
        "Planned asynchronous FastAPI (ASGI) backend with strict Pydantic data contract validation.",
        "Planned modular Angular SPA with reactive RxJS state and strong typing.",
        "Planned external movie API integration with input debouncing and response caching.",
        "Auto-generated Swagger / OpenAPI endpoint documentation.",
      ],
    },
    keyFeatures: {
      es: [
        "Catálogo Cinematográfico Dinámico: Exploración por géneros, populares, estrenos y tendencias.",
        "Ficha Técnica Exhaustiva: Reparto, sinopsis, duración, calificación y enlaces a trailers.",
        "Búsqueda Reactiva Instantánea: Filtros combinados por título, año y actor.",
        "Diseño Adaptable y Fluido: Interfaz moderna con modo oscuro cinematográfico.",
      ],
      en: [
        "Dynamic Movie Catalog: Browse by genre, trending releases, and top-rated classics.",
        "Detailed Film Data: Cast members, plot summaries, runtimes, and embedded trailers.",
        "Instant Reactive Search: Combined multi-criteria filtering by title, release year, and actor.",
        "Fluid Dark Theme: Modern cinematic UI with smooth transitions.",
      ],
    },
    technicalSpecs: [
      { label: { es: "Estado", en: "Status" }, value: { es: "En cola — Aún no iniciado", en: "Queued — Not started yet" } },
      { label: { es: "Backend Planificado", en: "Planned Backend" }, value: { es: "FastAPI (Python) + Pydantic", en: "FastAPI (Python) + Pydantic" } },
      { label: { es: "Frontend Planificado", en: "Planned Frontend" }, value: { es: "Angular + TypeScript", en: "Angular + TypeScript" } },
      { label: { es: "Datos", en: "Data" }, value: { es: "The Movie Database (TMDB) API", en: "The Movie Database (TMDB) API" } },
    ],
  },
  {
    id: "personal-games-world",
    projectType: "upcoming",
    status: "queued",
    category: "fullstack",
    image: projectQueuedImg,
    tags: ["En Cola", "React.js", "Express.js", "Node.js", "REST API", "Gaming Database"],
    repoPath: "C:\\Users\\pelie\\source\\repos\\GamesWorld",
    categoryLabel: { es: "En Cola • Proyecto Personal Futuro", en: "Queued • Upcoming Personal Project" },
    title: {
      es: "Games World — Portal de Videojuegos & Catálogo Gamer",
      en: "Games World — Gaming Database & Explorer",
    },
    shortDesc: {
      es: "Aún no iniciado — En nuestra cola de proyectos personales para desarrollar en el futuro. Concebido como un portal web gamer con catálogo multiplataforma en React y Express.js.",
      en: "Not started yet — Currently in our personal projects queue for future development. Planned as an interactive multi-platform gaming portal with React and Express.js.",
    },
    role: { es: "En Cola · Próximamente", en: "Queued · Coming Soon" },
    overview: {
      es: "Este proyecto aún no ha sido iniciado; se encuentra en nuestra cola de trabajos personales para comenzarlo en el futuro. Está pensado como una plataforma para la comunidad gamer que recopilará títulos de múltiples plataformas (PC, PlayStation, Xbox, Nintendo Switch) con frontend en React y backend en Express.js con caché de respuestas, requisitos de PC y biblioteca de favoritos.",
      en: "This project has not been started yet; it sits in our personal projects queue for future development. It is designed as a full-stack gaming hub cataloging video games across PC, PlayStation, Xbox, and Switch, powered by a React frontend and an Express.js caching API gateway.",
    },
    architectureHighlights: {
      es: [
        "Arquitectura desacoplada planificada entre frontend React y API Gateway en Express.js.",
        "Manejo de estado reactivo con Custom Hooks y persistencia en LocalStorage.",
        "Estrategia de caching en el backend para optimizar peticiones a APIs externas de videojuegos.",
        "Renderizado optimizado con skeleton loaders para galerías de imágenes.",
      ],
      en: [
        "Planned decoupled architecture: React client consuming a dedicated Express.js API gateway.",
        "Reactive state management via custom hooks with LocalStorage persistence.",
        "Server-side caching layer reducing third-party gaming API rate limit usage.",
        "Optimized conditional rendering with skeleton placeholders for high-resolution graphics.",
      ],
    },
    keyFeatures: {
      es: [
        "Explorador de Videojuegos Multiplataforma: Filtro por PC, consolas, géneros y fechas de lanzamiento.",
        "Fichas Técnicas para PC: Requisitos de hardware mínimos y recomendados.",
        "Galería de Capturas de Pantalla: Visor interactivo en pantalla completa.",
        "Biblioteca de Favoritos: Listas personalizadas de juegos pendientes y completados.",
      ],
      en: [
        "Cross-Platform Game Catalog: Filter by PC, console families, genres, and launch years.",
        "PC Specs Inspector: Minimum and recommended hardware requirement tables.",
        "Screenshot Gallery: Interactive full-screen media showcase.",
        "Favorites Wishlist: Saved personal lists of games to play and completed titles.",
      ],
    },
    technicalSpecs: [
      { label: { es: "Estado", en: "Status" }, value: { es: "En cola — Aún no iniciado", en: "Queued — Not started yet" } },
      { label: { es: "Frontend Planificado", en: "Planned Frontend" }, value: { es: "React 18 + Modern CSS", en: "React 18 + Modern CSS" } },
      { label: { es: "Backend Planificado", en: "Planned Backend" }, value: { es: "Node.js + Express.js REST API", en: "Node.js + Express.js REST API" } },
      { label: { es: "Datos", en: "Data" }, value: { es: "RAWG Video Games Database API", en: "RAWG Video Games Database API" } },
    ],
  },
  {
    id: "personal-mlb-stats",
    projectType: "personal",
    category: "fullstack",
    image: projectPersonalImg,
    tags: ["PHP", "MySQL", "Modelo-Vista-Controlador (MVC)", "Data Analytics", "Sabermetrics"],
    repoPath: "C:\\Users\\pelie\\source\\repos\\MlbStats",
    categoryLabel: { es: "Proyecto Personal • PHP & MySQL", en: "Personal Project • PHP & MySQL" },
    title: {
      es: "MLB Stats — Analítica de Béisbol & Tablas de Posiciones",
      en: "MLB Stats — Baseball Analytics & Standings",
    },
    shortDesc: {
      es: "Sistema de analítica deportiva para las Grandes Ligas de Béisbol (MLB) desarrollado en PHP nativo / MVC con MySQL y cálculo sabermétrico.",
      en: "Sports analytics platform for Major League Baseball (MLB) engineered with native PHP / MVC, MySQL, and automated sabermetric calculations.",
    },
    role: { es: "Full Stack Creator", en: "Full Stack Creator" },
    overview: {
      es: "Aplicación web completa desarrollada para procesar y visualizar estadísticas de béisbol de las Grandes Ligas (MLB). Implementada bajo el patrón arquitectónico Modelo-Vista-Controlador (MVC) en PHP con base de datos relacional MySQL. El sistema calcula automáticamente métricas sabermétricas avanzadas para bateadores (AVG, OBP, SLG, OPS) y lanzadores (ERA, WHIP, K/9), además de generar tablas de posiciones divisionales en tiempo real.",
      en: "End-to-end sports analytics web application engineered to parse and compute Major League Baseball (MLB) team and player statistics. Built upon the Model-View-Controller (MVC) architectural pattern using PHP and a relational MySQL database. Computes advanced sabermetric formulas (AVG, OBP, SLG, OPS, ERA, WHIP) and manages divisional standings.",
    },
    architectureHighlights: {
      es: [
        "Arquitectura limpia Modelo-Vista-Controlador (MVC) en PHP sin dependencias pesadas.",
        "Modelo relacional en MySQL con tablas normalizadas para equipos, jugadores, partidos y estadísticas.",
        "Algoritmos matemáticos implementados en backend para cálculo de fórmulas sabermétricas.",
        "Consultas SQL optimizadas con índices para generación rápida de tablas clasificatorias.",
      ],
      en: [
        "Clean Model-View-Controller (MVC) architecture in PHP without bulky frameworks.",
        "Relational MySQL schema with normalized entities for franchises, rosters, games, and box scores.",
        "Custom backend algorithms calculating complex baseball sabermetric equations.",
        "Optimized indexed SQL queries for sub-second divisional standings table generation.",
      ],
    },
    keyFeatures: {
      es: [
        "Tablas de Posiciones de la MLB: División Este, Central y Oeste de Liga Americana y Nacional.",
        "Líderes Estadísticos: Rankings de cuadrangulares, promedio de bateo, ponches y efectividad.",
        "Perfiles de Jugadores: Historial de rendimiento por temporada con comparativas.",
        "Panel de Carga y Registro: Módulo administrativo para actualizar resultados de juegos.",
      ],
      en: [
        "MLB Divisional Standings: American and National League division races.",
        "Statistical Leaders: League rankings for home runs, batting average, strikeouts, and ERA.",
        "Player Profiles: Career trajectory, seasonal breakdown, and head-to-head metrics.",
        "Administrative Scoring Portal: Internal module for box-score data ingestion.",
      ],
    },
    technicalSpecs: [
      { label: { es: "Backend", en: "Backend" }, value: { es: "PHP (Patrón MVC)", en: "PHP (MVC Pattern)" } },
      { label: { es: "Base de Datos", en: "Database" }, value: { es: "MySQL Relacional", en: "Relational MySQL" } },
      { label: { es: "Frontend", en: "Frontend" }, value: { es: "HTML5 + JavaScript + CSS3", en: "HTML5 + JavaScript + CSS3" } },
      { label: { es: "Cálculo", en: "Computation" }, value: { es: "Fórmulas Sabermétricas (OPS, ERA, WHIP)", en: "Sabermetric Formulas (OPS, ERA, WHIP)" } },
    ],
  },
  {
    id: "personal-tenantflow",
    projectType: "upcoming",
    status: "queued",
    category: "fullstack",
    image: projectQueuedImg,
    tags: ["En Cola", "Laravel", "Vue.js", "MySQL", "PropTech", "Multi-tenant"],
    repoPath: "C:\\Users\\pelie\\source\\repos\\TenantFlow",
    categoryLabel: { es: "En Cola • Proyecto Personal Futuro", en: "Queued • Upcoming Personal Project" },
    title: {
      es: "TenantFlow — Plataforma SaaS de Gestión Inmobiliaria",
      en: "TenantFlow — Property & Rental Management SaaS",
    },
    shortDesc: {
      es: "Aún no iniciado — En nuestra cola de proyectos personales para desarrollar en el futuro. Solución PropTech proyectada para administrar alquileres, contratos, cobros e incidencias.",
      en: "Not started yet — Currently in our personal projects queue for future development. Planned PropTech SaaS platform for rental properties, lease agreements, billing, and maintenance.",
    },
    role: { es: "En Cola · Próximamente", en: "Queued · Coming Soon" },
    overview: {
      es: "Este proyecto aún no ha sido iniciado; actualmente forma parte de nuestra cola de trabajos personales planificados para el futuro. TenantFlow está proyectado como una plataforma SaaS de gestión inmobiliaria (PropTech) con Laravel y Vue.js orientada a propietarios y administradores para automatizar inventario de propiedades, contratos, facturación de alquileres y reportes de mantenimiento.",
      en: "This project has not been started yet; it is currently in our personal projects queue scheduled for future development. TenantFlow is planned as a PropTech SaaS platform built with Laravel and Vue.js to automate property inventory, leasing lifecycles, recurring rent billing, and maintenance ticketing.",
    },
    architectureHighlights: {
      es: [
        "Arquitectura full stack desacoplada planificada: API REST en Laravel y frontend reactivo en Vue.js.",
        "Modelado de base de datos proyectado con Eloquent ORM, migraciones y claves foráneas en MySQL.",
        "Reglas de negocio planificadas para cálculo de mora, fechas de corte y depósitos de garantía.",
        "Módulo de reportes financieros con exportación de balances de ingresos y egresos.",
      ],
      en: [
        "Planned decoupled full stack architecture: Laravel REST API powering a reactive Vue.js SPA.",
        "Planned relational schema using Eloquent ORM, migrations, and referential integrity in MySQL.",
        "Planned automated business rules for late fees, billing cycles, and security deposits.",
        "Financial ledger and operational reporting module exporting revenue and maintenance balances.",
      ],
    },
    keyFeatures: {
      es: [
        "Inventario de Inmuebles: Registro de edificios, apartamentos, tarifas y estado de ocupación.",
        "Control de Contratos: Fechas de inicio/vencimiento, depósito y cláusulas de arrendamiento.",
        "Cobranza y Facturación: Emisión de recibos de pago con alerta de cuotas atrasadas.",
        "Gestión de Incidencias: Registro y seguimiento de reparaciones y solicitudes de inquilinos.",
      ],
      en: [
        "Property & Unit Inventory: Detailed tracking of buildings, units, rental rates, and occupancy.",
        "Lease Agreement Management: Start/end dates, security deposit escrow, and contract rules.",
        "Billing & Invoicing: Automatic rent payment receipt generation and delinquent account flags.",
        "Maintenance Ticket Tracker: Inbound repair requests and resolution workflow monitoring.",
      ],
    },
    technicalSpecs: [
      { label: { es: "Estado", en: "Status" }, value: { es: "En cola — Aún no iniciado", en: "Queued — Not started yet" } },
      { label: { es: "Backend Planificado", en: "Planned Backend" }, value: { es: "Laravel (PHP)", en: "Laravel (PHP)" } },
      { label: { es: "Frontend Planificado", en: "Planned Frontend" }, value: { es: "Vue.js", en: "Vue.js" } },
      { label: { es: "Base de Datos", en: "Database" }, value: { es: "MySQL", en: "MySQL" } },
    ],
  },
];

export const certificatesTranslations = {
  es: {
    subtitle: "Acreditaciones & Logros",
    heading: "Diplomas & Certificaciones",
    description: "Certificaciones oficiales y acreditaciones técnicas que avalan mis competencias en desarrollo web full stack, arquitectura de software y diseño multimedia.",
    viewCredentialBtn: "Ver Credencial",
    bannerTitle: "Curriculum Vitae Disponible",
    bannerDesc: "Revisa mi expediente profesional completo con detalles de formación académica, experiencia laboral y proyectos.",
    bannerBtn: "Visualizar & Descargar CV",
    modalVerified: "Credencial Verificada",
    modalInProgress: "En Curso · Cursando Actualmente",
    inProgressBadge: "En Curso",
    modalIssuer: "Institución Emisora",
    modalDate: "Fecha de Emisión",
    modalCode: "Código de Identificación",
    modalScope: "Alcance & Contenido",
    modalSkills: "Competencias Acreditadas",
    modalOfficialLink: "Ver Credencial Oficial",
    modalSkillsLink: "Ver Habilidades Asociadas",
    modalPdfLink: "Ver / Descargar PDF",
    modalVerificationLabel: "Verificación & Documento",
    modalDone: "Listo",
  },
  en: {
    subtitle: "Accreditations & Honors",
    heading: "Diplomas & Certifications",
    description: "Official technical credentials and accreditations validating my competencies across full stack web engineering, software architecture, and multimedia design.",
    viewCredentialBtn: "View Credential",
    bannerTitle: "Curriculum Vitae Available",
    bannerDesc: "Review my full professional profile with detailed educational background, work experience, and production systems.",
    bannerBtn: "View & Download CV",
    modalVerified: "Verified Credential",
    modalInProgress: "In Progress · Currently Studying",
    inProgressBadge: "In Progress",
    modalIssuer: "Issuing Organization",
    modalDate: "Issue Date",
    modalCode: "Credential ID",
    modalScope: "Scope & Syllabus",
    modalSkills: "Accredited Competencies",
    modalOfficialLink: "Verify Official Credential",
    modalSkillsLink: "View Associated Skills",
    modalPdfLink: "View / Download PDF",
    modalVerificationLabel: "Verification & Document",
    modalDone: "Done",
  },
};

export const certificatesDataI18n: CertificateItemI18n[] = [
  {
    id: "cert-talento-digital-nube-avanzado",
    title: {
      es: "Computación en la Nube — Nivel Avanzado",
      en: "Cloud Computing — Advanced Level",
    },
    issuer: {
      es: "Talento Digital",
      en: "Talento Digital",
    },
    date: "En curso · 2026",
    credentialId: "Talento Digital • En Curso (10 módulos / 38 lecciones)",
    inProgress: true,
    category: { es: "Formación en Curso • Cloud Computing", en: "In Progress • Cloud Computing" },
    description: {
      es: "Actualmente cursando la especialización avanzada en Computación en la Nube de Talento Digital (10 módulos, 38 lecciones). Incluye fundamentos de arquitectura cloud, redes avanzadas y conectividad a escala, patrones de diseño para microservicios, arquitectura de datos Big Data en tiempo real, orquestación de contenedores en producción, flujos Serverless y coreografía de eventos (AWS), y DevSecOps.",
      en: "Currently enrolled in the Advanced Cloud Computing specialization by Talento Digital (10 modules, 38 lessons). Covers cloud architecture fundamentals, advanced networking at scale, microservices design patterns, real-time Big Data architecture, production container orchestration, Serverless & event choreography (AWS), and DevSecOps.",
    },
    skills: [
      "Cloud Architecture",
      "AWS",
      "Microservicios",
      "Serverless",
      "Contenedores",
      "Big Data en Tiempo Real",
      "DevSecOps",
      "Redes a Escala",
    ],
  },
  {
    id: "certiplus-full-stack-associate",
    title: {
      es: "Full Stack Developer Certification Associate",
      en: "Full Stack Developer Certification Associate",
    },
    issuer: {
      es: "Certiplus",
      en: "Certiplus",
    },
    date: "15 Nov 2026 – 14 Nov 2029",
    credentialId: "c508b040-e292-44c9-a2ec-b993dcd6b6dd",
    image: certCertiplusImg,
    verifyUrl: "https://certiplus.io/certification/validation?id=c508b040-e292-44c9-a2ec-b993dcd6b6dd",
    pdfUrl: "/documents/certiplus-full-stack-associate.pdf",
    category: { es: "Certificación Asociada • Desarrollo Full Stack", en: "Associate Certification • Full Stack Development" },
    description: {
      es: "Obtuve la certificación Full Stack Developer Certification Associate de CertiPlus. Durante el curso estudié desarrollo de APIs REST con Express y Fastify, consultas con PostgreSQL y MongoDB, despliegue con Docker e integración continua con GitHub Actions. También trabajé temas de seguridad web y pruebas de APIs y componentes React.",
      en: "Earned the Full Stack Developer Certification Associate from CertiPlus. Covered REST API development with Express and Fastify, querying PostgreSQL and MongoDB, container deployment with Docker, continuous integration with GitHub Actions, web security, and testing APIs and React components.",
    },
    skills: ["Express", "Fastify", "PostgreSQL", "MongoDB", "Docker", "GitHub Actions", "Seguridad Web", "React Testing"],
  },
  {
    id: "cert-indotel-fullstack-avanzado",
    title: {
      es: "Desarrollo Web Full Stack - Avanzado",
      en: "Full Stack Web Development - Advanced",
    },
    issuer: {
      es: "Talento Digital",
      en: "Talento Digital",
    },
    date: "13 Nov 2026",
    credentialId: "Talento Digital • 80 horas",
    verifyUrl: "https://www.linkedin.com/in/eliezer-alberto-pena-zabala-ab4aa82b1/overlay/Certifications/1562166910/treasury/?profileId=ACoAAEsXLigB0xc0wQExZwEH10Vk86biepzEMyM",
    skillsUrl: "https://www.linkedin.com/in/eliezer-alberto-pena-zabala-ab4aa82b1/overlay/1562166910/skill-associations-details/?associationType=certifications",
    pdfUrl: "/documents/talento-digital-full-stack-avanzado.pdf",
    category: { es: "Certificación Oficial • Full Stack Avanzado", en: "Official Certification • Advanced Full Stack" },
    description: {
      es: "Certificación de Desarrollo Web Full Stack - Nivel Avanzado emitida por Talento Digital (INDOTEL / BID / Cymetria). Formación avanzada en arquitectura de aplicaciones web, contenedores con Docker, orquestación con Kubernetes, APIs REST, bases de datos y despliegue continuo.",
      en: "Advanced Full Stack Web Development certification issued by Talento Digital (INDOTEL / IDB / Cymetria). Covers advanced web architecture, Docker containerization, Kubernetes orchestration, REST APIs, databases, and CI/CD workflows.",
    },
    skills: ["Docker", "Kubernetes", "Node.js", "React", "PostgreSQL", "MongoDB", "APIs REST", "CI/CD", "GitHub Actions", "Seguridad Web"],
  },
  {
    id: "cert-talento-digital-fullstack-intermedio",
    title: {
      es: "Desarrollo Web Full Stack - Intermedio",
      en: "Full Stack Web Development - Intermediate",
    },
    issuer: {
      es: "Talento Digital",
      en: "Talento Digital",
    },
    date: "19 Ene 2026",
    credentialId: "Talento Digital • 80 horas",
    verifyUrl: "https://www.linkedin.com/in/eliezer-alberto-pena-zabala-ab4aa82b1/overlay/Certifications/395967868/treasury/?profileId=ACoAAEsXLigB0xc0wQExZwEH10Vk86biepzEMyM",
    skillsUrl: "https://www.linkedin.com/in/eliezer-alberto-pena-zabala-ab4aa82b1/overlay/395967868/skill-associations-details/?associationType=certifications",
    pdfUrl: "/documents/talento-digital-full-stack-intermedio.pdf",
    category: { es: "Certificación Oficial • Full Stack Intermedio", en: "Official Certification • Intermediate Full Stack" },
    description: {
      es: "Certificación de Desarrollo Web Full Stack - Nivel Intermedio de 80 horas emitida el 19 de enero de 2026 por Talento Digital (INDOTEL / BID / Cymetria). Enfocada en diseño UX/UI, desarrollo backend con Node.js, integración de interfaces web modernas y construcción de APIs.",
      en: "80-hour Intermediate Full Stack Web Development certification issued on January 19, 2026 by Talento Digital (INDOTEL / IDB / Cymetria). Focused on UX/UI design, Node.js backend development, modern web UI engineering, and API integration.",
    },
    skills: ["Diseño UX/UI", "Node.js", "Desarrollo Web", "APIs REST"],
  },
  {
    id: "cert-ingles-inmersion",
    title: {
      es: "Programa de Inglés por Inmersión — Completado",
      en: "English Immersion Program — Completed",
    },
    issuer: {
      es: "Ministerio de Educación Superior, Ciencia y Tecnología (MESCYT)",
      en: "Ministry of Higher Education, Science and Technology (MESCYT)",
    },
    date: "Completado",
    credentialId: "MESCYT • Inglés por Inmersión",
    category: { es: "Idiomas • Programa Completado", en: "Languages • Completed Program" },
    description: {
      es: "Programa de Inglés por Inmersión culminado satisfactoriamente. Formación intensiva en fluidez verbal, comprensión auditiva, redacción técnica y comunicación profesional y corporativa en idioma inglés.",
      en: "Successfully completed the English Immersion Program. Intensive training focused on spoken fluency, listening comprehension, technical reading and writing, and professional English communication.",
    },
    skills: ["Inglés Profesional", "Comunicación Oral", "Redacción Técnica", "Comprensión Auditiva", "Nivel B1 / C1"],
  },
  {
    id: "cert-fabio-amable-mota",
    title: {
      es: "Bachiller Técnico (BTech) en Diseño de Páginas Web & Recursos Multimedia",
      en: "Bachelor of Technology (BTech) in Web Design & Digital Resources",
    },
    issuer: {
      es: "Instituto Tecnológico Fabio Amable Mota",
      en: "Instituto Tecnológico Fabio Amable Mota",
    },
    date: "Ago 2023 – May 2025",
    credentialId: "ITFAM-BTECH-984592155",
    verifyUrl: "https://www.linkedin.com/in/eliezer-alberto-pena-zabala-ab4aa82b1/details/education/edit/forms/984592155/",
    skillsUrl: "https://www.linkedin.com/in/eliezer-alberto-pena-zabala-ab4aa82b1/overlay/984592155/skill-associations-details/",
    category: { es: "Grado Técnico Profesional", en: "Vocational Technical Degree" },
    description: {
      es: "Título de Bachiller Técnico en Informática, Diseño de Páginas Web y Recursos Multimedia. Formación en instalación y configuración de equipos informáticos, desarrollo de interfaces web, diseño multimedia y administración de sistemas.",
      en: "Vocational Technical Degree in Computing, Web Design, and Digital Multimedia Resources. Hands-on education covering computer hardware installation, web layout engineering, multimedia assets, and network systems.",
    },
    skills: ["Equipos Informáticos", "Instalación de Equipos", "Diseño Web", "Multimedia", "Mantenimiento"],
  },
];

export const timelineTranslations = {
  es: {
    subtitle: "Trayectoria & Experiencia",
    heading: "Experiencia Laboral",
    description: "Un desglose cronológico de mi evolución profesional en empresas de tecnología (Nurbansoft, Precisa Group, DETP) y mis roles formativos fuera del área de tecnología.",
    tabAll: "Toda la Trayectoria",
    tabTech: "💻 Experiencia Tech (Nurbansoft, Precisa, DETP)",
    tabOther: "🌐 Experiencia Operativa & Comercial",
    badgeTech: "Desarrollo de Software",
    badgeOther: "Experiencia Fuera del Área",
  },
  en: {
    subtitle: "Career & Milestones",
    heading: "Work Experience",
    description: "A chronological overview of my career evolution across tech companies (Nurbansoft, Precisa Group, DETP) and formative commercial/operational roles.",
    tabAll: "Full Career History",
    tabTech: "💻 Tech Experience (Nurbansoft, Precisa, DETP)",
    tabOther: "🌐 Operations & Commercial Roles",
    badgeTech: "Software Engineering",
    badgeOther: "Out-of-Area Experience",
  },
};

export const timelineDataI18n: TimelineEntryI18n[] = [
  {
    id: "precisa-job",
    type: "tech",
    date: { es: "", en: "" },
    title: {
      es: "Full Stack Developer",
      en: "Full Stack Developer",
    },
    subtitle: {
      es: "Precisa Group · Abr 2026 – Presente · Híbrido",
      en: "Precisa Group · Apr 2026 – Present · Hybrid",
    },
    location: {
      es: "Santo Domingo, Rep. Dom.",
      en: "Santo Domingo, Dominican Republic",
    },
    description: {
      es: "Desarrollo integral de plataformas empresariales: Collecta Web (React + Express), Portal Web Gerencial (KPIs, agentes de call center, ventas con Supabase y PostgreSQL) y Sistema de Recursos Humanos (HRIS).",
      en: "Full-stack development of enterprise platforms: Collecta Web (React + Express email API), Executive Management Portal (call center KPIs, agent presence, sales tracking via Supabase/PostgreSQL), and Human Resources (HRIS).",
    },
    bullets: {
      es: [
        "Portal Web Gerencial: Dashboard de gestión y métricas con monitoreo de agentes de call center (activos, volumen de llamadas, tarjetas vendidas) procesando datos del sistema principal mediante ETL.",
        "Sistema de Recursos Humanos: Plataforma integral para la administración centralizada de colaboradores, solicitudes, contratos e interfaces tanto frontend como backend.",
        "Collecta Web: Aplicación web corporativa en React con API en Express.js para despacho y recepción de correos y solicitudes.",
        "Persistencia y modelado sobre Supabase y PostgreSQL con diseño de APIs RESTful modulares.",
      ],
      en: [
        "Executive Management Portal: Operational KPI dashboard tracking call center agents (active states, call volume, card sales) via automated ETL from the corporate platform.",
        "Human Resources System: Comprehensive HR platform managing employee records, contracts, and workforce administrative workflows across frontend and backend.",
        "Collecta Web: Corporate web application built in React supported by an Express.js API dedicated to transactional email communications.",
        "Relational database modeling on Supabase & PostgreSQL with modular RESTful APIs.",
      ],
    },
    skills: ["React", "Express.js", "Supabase", "PostgreSQL", "APIs REST", "Data Processing", "ETL"],
    icon: faCode,
    iconBg: "#5000ca",
  },
  {
    id: "nurbansoft-job",
    type: "tech",
    date: { es: "", en: "" },
    title: {
      es: "Junior Software Developer",
      en: "Junior Software Developer",
    },
    subtitle: {
      es: "Nurbansoft · Jun 2023 – May 2025 · Tiempo Completo",
      en: "Nurbansoft · Jun 2023 – May 2025 · Full-time",
    },
    location: {
      es: "Santo Domingo, Rep. Dom.",
      en: "Santo Domingo, Dominican Republic",
    },
    description: {
      es: "Desarrollo de APIs en ASP.NET para sistemas empresariales ERP y POS aplicando una arquitectura Onion de 4 capas (Domain, Application, Infrastructure y API) para asegurar escalabilidad y mantenibilidad.",
      en: "Development of ASP.NET APIs for ERP and POS enterprise systems, applying a 4-tier Onion architecture (Domain, Application, Infrastructure, and API) to ensure scalability and maintainability.",
    },
    bullets: {
      es: [
        "Desarrollo de APIs en ASP.NET para sistemas empresariales ERP y POS, aplicando una arquitectura Onion de 4 capas (Domain, Application, Infrastructure y API).",
        "Implementación de funcionalidades backend como autenticación, gestión de roles, control de accesos y lógica de negocio.",
        "Desarrollo frontend en Angular utilizando una arquitectura basada en características (feature-based), creando módulos organizados y reutilizables.",
        "Construcción de un sistema de gestión de usuarios con ASP.NET en el backend y Blazor en el frontend, incluyendo gestión de usuarios, roles y permisos.",
        "Aplicación de mejores prácticas de desarrollo, principios de Clean Architecture y código mantenible, evitando el hardcoding y promoviendo soluciones escalables.",
      ],
      en: [
        "Development of ASP.NET APIs for ERP and POS enterprise systems, applying a 4-tier Onion architecture (Domain, Application, Infrastructure, and API) to ensure scalability and maintainability.",
        "Implementation of backend functionalities such as authentication, role management, access control, and business logic.",
        "Frontend development in Angular using a feature-based architecture, creating organized, reusable modules focused on a positive user experience.",
        "Building a user management system with ASP.NET on the backend and Blazor on the frontend, including user, role, and permission management.",
        "Application of best development practices, Clean Architecture principles, and maintainable code, avoiding hardcoding and promoting scalable solutions.",
      ],
    },
    skills: ["ASP.NET Web API", "Arquitectura Onion", "Angular", "Blazor", "C#", "SQL Server", "Clean Architecture"],
    icon: faLayerGroup,
    iconBg: "#7b2cbf",
  },
  {
    id: "detp-job",
    type: "tech",
    date: { es: "", en: "" },
    title: {
      es: "Trainee Software Developer",
      en: "Trainee Software Developer",
    },
    subtitle: {
      es: "Dirección de Educación Técnico Profesional (DETP) · Ene 2023 – Jul 2023",
      en: "Dirección de Educación Técnico Profesional (DETP) · Jan 2023 – Jul 2023",
    },
    location: {
      es: "Santo Domingo, Rep. Dom.",
      en: "Santo Domingo, Dominican Republic",
    },
    description: {
      es: "Participación en el desarrollo de una plataforma para conectar estudiantes de institutos técnicos con empresas y facilitar la gestión de pasantías, así como la administración de materiales, finanzas y matrículas.",
      en: "Contributed to developing a platform connecting vocational institute students with companies for internship placement, material inventory tracking, and center finances.",
    },
    bullets: {
      es: [
        "Desarrollo de plataforma de vinculación entre estudiantes de institutos técnicos y empresas para gestión ágil de pasantías.",
        "Sistema administrativo para centros educativos: seguimiento de entrada/salida de materiales, gestión de registros financieros y monitoreo de matrícula.",
        "Desarrollo utilizando Laravel para el backend y Vue.js para el frontend bajo el patrón Modelo-Vista-Controlador (MVC).",
        "Implementación de funcionalidades clave y estructuración general del sistema en equipo colaborativo.",
      ],
      en: [
        "Participated in the development of a platform connecting students from technical institutes with companies to facilitate internship management.",
        "Administrative center platform managing educational centers: tracking entry/exit of materials, managing financial records, and monitoring student enrollment.",
        "Developed using Laravel for backend and Vue.js for frontend under the Model-View-Controller (MVC) pattern.",
        "Implemented key business features and overall system structure in an agile collaborative team.",
      ],
    },
    skills: ["Vue.js", "Laravel", "PHP", "MySQL", "Modelo-Vista-Controlador (MVC)", "APIs REST"],
    icon: faBriefcase,
    iconBg: "#3c096c",
  },
  {
    id: "callcenter-cobros-ops",
    type: "other",
    date: { es: "", en: "" },
    title: {
      es: "Agente de Call Center — Gestión de Cobros",
      en: "Call Center Agent — Debt Collection & Account Recovery",
    },
    subtitle: {
      es: "Servicios Financieros & Recuperación de Cartera",
      en: "Financial Services & Delinquent Account Recovery",
    },
    location: {
      es: "Santo Domingo, Rep. Dom.",
      en: "Santo Domingo, Dominican Republic",
    },
    description: {
      es: "Gestión telefónica de cobranzas de cuentas vencidas, negociación de acuerdos y compromisos de pago, y manejo de objeciones bajo cumplimiento de metas operativas.",
      en: "Outbound and inbound telephone collection for delinquent accounts, payment agreements negotiation, balance reconciliation, and customer dispute resolution under strict recovery quotas.",
    },
    bullets: {
      es: [
        "Negociación asertiva con clientes para la estructuración y cumplimiento de promesas de pago.",
        "Manejo de objeciones, comunicación efectiva y resolución de discrepancias en estados de cuenta bajo alta presión.",
        "Experiencia operativa directa que permitió comprender a fondo la dinámica de los agentes de call center, KPIs y flujos de cobranza, aplicada posteriormente al desarrollar el Portal Gerencial en Precisa Group y módulos de software financiero.",
      ],
      en: [
        "Assertive negotiation with clients to establish structured payment promises and debt settlement agreements.",
        "Objection handling, effective conflict mediation, and reconciling account statement balances under pressure.",
        "Direct operational field experience providing deep understanding of call center KPIs, agent presence, and payment reconciliation—later applied directly in software solutions for Precisa Group and financial software modules.",
      ],
    },
    skills: ["Gestión de Cobros", "Negociación Asertiva", "Manejo de Objeciones", "Métricas de Call Center", "Atención Telefónica"],
    icon: faHeadset,
    iconBg: "#0284c7",
  },
];

export const contactTranslations = {
  es: {
    heading: "Contáctame",
    subtitle: "¿Tienes un proyecto por realizar o una vacante para colaborar? ¡Hagámoslo realidad!",
    nameLabel: "Tu Nombre",
    namePlaceholder: "¿Cuál es tu nombre?",
    nameError: "Por favor ingresa tu nombre",
    emailLabel: "Correo / Teléfono",
    emailPlaceholder: "¿Cómo puedo contactarte?",
    emailError: "Por favor ingresa un correo electrónico o teléfono válido",
    msgLabel: "Mensaje",
    msgPlaceholder: "Escribe tu consulta o propuesta...",
    msgError: "Por favor ingresa tu mensaje",
    sendBtn: "Enviar Mensaje",
    sendingBtn: "Enviando...",
    successMsg: "¡Mensaje enviado correctamente! Gracias por escribirme, te responderé muy pronto.",
    errorMsg: "No se pudo enviar automáticamente en este momento. Puedes abrir tu cliente de correo o copiar mi correo directo.",
    openMailClientBtn: "Abrir en mi correo",
    copyEmailBtn: "Copiar correo",
    copiedEmailBtn: "¡Correo copiado!",
    directContactLabel: "Contacto directo:",
  },
  en: {
    heading: "Contact Me",
    subtitle: "Have a project waiting to be realized or an engineering role to discuss? Let's collaborate!",
    nameLabel: "Your Name",
    namePlaceholder: "What's your name?",
    nameError: "Please enter your name",
    emailLabel: "Email / Phone",
    emailPlaceholder: "How can I reach you?",
    emailError: "Please enter a valid email address or phone number",
    msgLabel: "Message",
    msgPlaceholder: "Send me any inquiries, proposals, or questions...",
    msgError: "Please enter your message",
    sendBtn: "Send Message",
    sendingBtn: "Sending...",
    successMsg: "Message sent successfully! Thank you for reaching out — I'll get back to you soon.",
    errorMsg: "Could not send automatically right now. You can open your email app or copy my direct email below.",
    openMailClientBtn: "Open Email App",
    copyEmailBtn: "Copy Email",
    copiedEmailBtn: "Email Copied!",
    directContactLabel: "Direct contact:",
  },
};

export const footerTranslations = {
  es: {
    text: "Diseñado y desarrollado por Eliezer Peña · Precisa Group · Nurbansoft · DETP",
  },
  en: {
    text: "Designed and engineered by Eliezer Peña · Precisa Group · Nurbansoft · DETP",
  },
};

export const cvTranslations = {
  es: {
    modalTitle: "Curriculum Vitae Profesional",
    printBtn: "Imprimir / Guardar PDF",
    closeBtn: "Cerrar",
    profileTitle: "Perfil Profesional",
    profileText: "Desarrollador de Software Full Stack con trayectoria activa en el área desde el 4 de agosto de 2025. Actualmente me desempeño en Precisa Group desarrollando plataformas corporativas (Collecta Web, Portal Gerencial y HRIS), con experiencia previa en Nurbansoft construyendo sistemas empresariales ERP y POS con ASP.NET Web API (Arquitectura Onion de 4 capas), Angular y Blazor, además de plataformas en la DETP con Laravel y Vue.js. Especialista en arquitecturas limpias, código modular y bases de datos relacionales (PostgreSQL, SQL Server, MySQL).",
    eduTitle: "Educación Académica & Técnica",
    eduDegree: "Ingeniería de Software / Sistemas",
    eduStatus: "En curso",
    eduInst: "Universidad del Caribe (UNICARIBE) — Santo Domingo, Rep. Dom.",
    eduDesc: "Formación académica superior en ciencias de la computación, arquitectura de software, principios SOLID, modelado relacional y metodologías ágiles.",
    btechTitle: "Bachelor of Technology (BTech) — Diseño Web y Recursos Digitales",
    btechInst: "Instituto Tecnológico Fabio Amable Mota",
    btechDesc: "Formación técnica especializada en diseño web, recursos multimedia, equipos informáticos e instalación de sistemas.",
    mescytTitle: "Inglés por Inmersión para la Educación Superior",
    mescytInst: "Ministerio de Educación Superior, Ciencia y Tecnología (MESCYT)",
    mescytDesc: "Nivel B1 / C1 Profesional — Fluidez conversacional, redacción técnica y comunicación corporativa en inglés.",
    languagesTitle: "Idiomas & Comunicación",
    langSpanish: "Español: Nativo (C2)",
    langEnglish: "Inglés: Nivel B1 / C1 (Inglés por Inmersión - MESCYT)",
    techExpTitle: "Experiencia Laboral en Tecnología",
    outAreaTitle: "Experiencia Multidisciplinaria & Fuera del Área",
    skillsTitle: "Competencias Técnicas",
    certsTitle: "Diplomas & Certificaciones",
  },
  en: {
    modalTitle: "Professional Curriculum Vitae",
    printBtn: "Print / Save as PDF",
    closeBtn: "Close",
    profileTitle: "Professional Summary",
    profileText: "Full Stack Software Developer active in the field since August 4, 2025. Currently working at Precisa Group engineering corporate platforms (Collecta Web, Management Portal, and HRIS), with experience at Nurbansoft building ERP and POS systems with ASP.NET Web API (4-tier Onion Architecture), Angular, and Blazor, alongside educational platforms at DETP with Laravel and Vue.js. Specialist in Clean Architecture, modular services, and relational databases (PostgreSQL, SQL Server, MySQL).",
    eduTitle: "Higher & Technical Education",
    eduDegree: "Software Systems Engineering",
    eduStatus: "In Progress",
    eduInst: "Universidad del Caribe (UNICARIBE) — Santo Domingo, Dominican Republic",
    eduDesc: "Higher academic degree in computer science, software architecture, SOLID principles, relational data persistence, and agile workflows.",
    btechTitle: "Bachelor of Technology (BTech) — Web Design & Digital Resources",
    btechInst: "Instituto Tecnológico Fabio Amable Mota",
    btechDesc: "Vocational technical degree covering web layout design, digital multimedia resources, computer hardware, and system installation.",
    mescytTitle: "English Immersion Program for Higher Education",
    mescytInst: "Ministry of Higher Education, Science and Technology (MESCYT)",
    mescytDesc: "B1 / C1 Professional Level — Spoken fluency, technical documentation, and international business communication.",
    languagesTitle: "Languages & Communication",
    langSpanish: "Spanish: Native (C2)",
    langEnglish: "English: B1 / C1 Level (English Immersion Program - MESCYT)",
    techExpTitle: "Technical Software Experience",
    outAreaTitle: "Multidisciplinary & Out-of-Area Experience",
    skillsTitle: "Technical Competencies",
    certsTitle: "Diplomas & Certificaciones",
  },
};
