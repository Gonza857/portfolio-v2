import type { Language } from "@/context/language-context"

export interface ExperienceHighlight {
    label?: string
    text: string
}

export interface ExperienceSubProject {
    name: string
    technologies: string[]
    highlights: ExperienceHighlight[]
}

export interface ExperienceItem {
    id: number
    company: string
    position: string
    period: string
    logo: string | null
    projects?: ExperienceSubProject[]
    highlights?: ExperienceHighlight[]
    technologies?: string[]
}

export const experienceData: Record<Language, ExperienceItem[]> = {
    es: [
        {
            id: 1,
            company: "Netone",
            position: "Desarrollador Full Stack",
            period: "Ago 2025 - Nov 2026",
            logo: "/experience/netone.png",
            projects: [
                {
                    name: "Plataforma E-commerce Multitenant (TornadoStore)",
                    technologies: ["PHP", "MySQL", "JavaScript", "TypeScript", "React", "AI-Driven"],
                    highlights: [
                        {
                            label: "Integraciones",
                            text: "Sincronización masiva de productos para dropshipping e integraciones con medios logísticos vía API REST y XML.",
                        },
                        {
                            label: "Modernización",
                            text: "Desarrollé desde cero un nuevo módulo de carrito de compras en React integrado sobre la plataforma existente.",
                        },
                        {
                            label: "Seguridad y Performance",
                            text: "Mitigación de vulnerabilidades (sanitización de inputs, control de sesiones), optimización de consultas SQL críticas y refactorización de código legacy asistida por agentes de IA (Codex), acelerando los tiempos de entrega y mantenimiento.",
                        },
                        {
                            label: "Soporte Productivo",
                            text: "Resolución autónoma de incidencias críticas en producción, soporte técnico y gestión de despliegues.",
                        },
                    ],
                },
                {
                    name: "Plataforma Fintech (Wise Capital)",
                    technologies: [
                        "Java",
                        "Spring Boot",
                        "Hibernate",
                        "Angular",
                        "TypeScript",
                        "Ionic",
                        "Cypress",
                        "jQuery",
                        "AI-Driven",
                    ],
                    highlights: [
                        {
                            label: "Lógica Transaccional",
                            text: "Desarrollo de servicios REST y reglas de negocio para operaciones financieras. Integración continua entre servicios de backend y clientes web/móviles desarrollados en Angular, TypeScript e Ionic.",
                        },
                        {
                            label: "Testing y Calidad",
                            text: "Implementación de arquitectura de pruebas E2E con Cypress, previniendo regresiones previo a pases a producción.",
                        },
                        {
                            label: "Refactorización",
                            text: "Mantenimiento evolutivo y modernización de módulos de backoffice en Java y jQuery.",
                        },
                    ],
                },
            ],
            highlights: [
                {
                    label: "Desarrollo AI-Driven",
                    text: "Adopción diaria de agentes de IA, prompt engineering y asistentes de código en el flujo de trabajo para análisis de código complejo, debugging, refactorización y testing, acelerando entregas y elevando la calidad técnica.",
                },
            ],
        },
        {
            id: 2,
            company: "Freelance",
            position: "Desarrollador Full Stack",
            period: "2022 - Actualidad",
            logo: null,
            highlights: [
                {
                    label: "Vitrino App – Catálogo online",
                    text: "Catálogo web interactivo (Next.js, TypeScript, Supabase) con arquitectura modular orientado a productos digitales, complementado con un panel administrativo para gestión centralizada de inventario, categorización y control de stock.",
                },
                {
                    label: "Las Breñas – E-Commerce",
                    text: "Diseño y desarrollo integral de plataforma e-commerce (Next.js, Tailwind CSS, Supabase), implementando autenticación, catálogo y panel administrativo para gestión de stock y pedidos.",
                },
                {
                    label: "GBM - Ingeniería y Ambiente – Landing Page",
                    text: "Maquetación y desarrollo de la interfaz de usuario a partir de prototipos UI/UX, construyendo componentes modulares, reutilizables y responsivos en React.",
                },
                {
                    label: "Red Solana – Gestión de cajeros y sorteos",
                    text: "Desarrollo de plataforma web de gestión operativa para casinos (Next.js, Firebase), implementando módulos ABM, autenticación y reglas de negocio para sorteos y control de premios.",
                },
            ],
        },
    ],
    en: [
        {
            id: 1,
            company: "Netone",
            position: "Full Stack Developer",
            period: "Aug 2025 - Nov 2026",
            logo: "/experience/netone.png",
            projects: [
                {
                    name: "Multitenant E-commerce Platform (TornadoStore)",
                    technologies: ["PHP", "MySQL", "JavaScript", "TypeScript", "React", "AI-Driven"],
                    highlights: [
                        {
                            label: "Integrations",
                            text: "Bulk product synchronization for dropshipping and integrations with logistics providers via REST APIs and XML.",
                        },
                        {
                            label: "Modernization",
                            text: "Built a new React shopping cart module from scratch, seamlessly integrated into the existing platform.",
                        },
                        {
                            label: "Security & Performance",
                            text: "Vulnerability mitigation (input sanitization, session management), optimization of critical SQL queries, and AI-assisted legacy code refactoring (Codex), accelerating delivery and maintenance cycles.",
                        },
                        {
                            label: "Production Support",
                            text: "Autonomous resolution of critical production incidents, technical support, and deployment management.",
                        },
                    ],
                },
                {
                    name: "Fintech Platform (Wise Capital)",
                    technologies: [
                        "Java",
                        "Spring Boot",
                        "Hibernate",
                        "Angular",
                        "TypeScript",
                        "Ionic",
                        "Cypress",
                        "jQuery",
                        "AI-Driven",
                    ],
                    highlights: [
                        {
                            label: "Transactional Logic",
                            text: "Development of REST services and business rules for financial operations. Continuous integration between backend services and Angular, TypeScript, and Ionic web/mobile clients.",
                        },
                        {
                            label: "Testing & Quality",
                            text: "Implementation of E2E testing architecture with Cypress, preventing regressions prior to production releases.",
                        },
                        {
                            label: "Refactoring",
                            text: "Feature enhancements and modernization of Java and jQuery backoffice modules.",
                        },
                    ],
                },
            ],
            highlights: [
                {
                    label: "AI-Driven Development",
                    text: "Daily adoption of AI agents, prompt engineering, and coding assistants across the development lifecycle for complex codebase analysis, debugging, refactoring, and testing, accelerating delivery and code quality.",
                },
            ],
        },
        {
            id: 2,
            company: "Freelance",
            position: "Full Stack Developer",
            period: "2022 - Present",
            logo: null,
            highlights: [
                {
                    label: "Vitrino App – Online Catalog",
                    text: "Interactive web catalog (Next.js, TypeScript, Supabase) with a modular architecture focused on digital products, paired with an admin dashboard for centralized inventory, categorization, and stock control.",
                },
                {
                    label: "Las Breñas – E-Commerce",
                    text: "End-to-end design and development of an e-commerce platform (Next.js, Tailwind CSS, Supabase), implementing authentication, product catalog, and an admin panel for stock and order management.",
                },
                {
                    label: "GBM - Ingeniería y Ambiente – Landing Page",
                    text: "UI layout and frontend development from UI/UX prototypes, building modular, reusable, and responsive components in React.",
                },
                {
                    label: "Red Solana – Cashier & Raffle Management",
                    text: "Development of an operational web management platform for casinos (Next.js, Firebase), implementing CRUD modules, authentication, and business rules for raffles and prize tracking.",
                },
            ],
        },
    ],
}
