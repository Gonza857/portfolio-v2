import type { Language } from "@/context/language-context"

export interface ExperienceItem {
    id: number
    company: string
    position: string
    period: string
    logo: string | null
    context: string
    responsibilitiesSummary: string
    responsibilities: string[]
    impact: string
    technologies: string[]
}

export const experienceData: Record<Language, ExperienceItem[]> = {
    es: [
        {
            id: 1,
            company: "Netone",
            position: "Desarrollador Full Stack",
            period: "Ago 2025 - Nov 2026",
            logo: "/experience/netone.png",
            context:
                "Formé parte del equipo de desarrollo trabajando en simultáneo sobre dos sistemas en producción: TornadoStore (plataforma e-commerce multitenant) y Wise Capital (plataforma fintech).",
            responsibilitiesSummary:
                "Desarrollo Full Stack de punta a punta, integraciones con APIs, testing E2E con Cypress y soporte productivo en vivo.",
            responsibilities: [
                "Desarrollé y mantuve funcionalidades Full Stack de punta a punta, desde APIs REST y optimización de consultas SQL hasta interfaces en React, Angular e Ionic.",
                "Construí desde cero el nuevo módulo de carrito de compras en React e integraciones con APIs de logística y dropshipping en TornadoStore.",
                "Implementé pruebas automatizadas E2E con Cypress para flujos web y mobile en Wise Capital, además de modernizar módulos legacy de backoffice.",
                "Resolví de forma autónoma incidencias críticas en producción, mitigando vulnerabilidades y acompañando los despliegues.",
            ],
            impact:
                "Aporté autonomía para resolver problemas y modernizar módulos clave sobre sistemas en vivo sin frenar la operación comercial, reduje regresiones antes de salir a producción con testing E2E y aceleré los tiempos de entrega integrando flujos AI-Driven en el día a día.",
            technologies: [
                "Java",
                "Spring Boot",
                "PHP",
                "React",
                "Angular",
                "TypeScript",
                "Ionic",
                "MySQL",
                "Hibernate",
                "Cypress",
                "AI-Driven",
            ],
        },
        {
            id: 2,
            company: "Freelance",
            position: "Desarrollador Full Stack",
            period: "2022 - Actualidad",
            logo: null,
            context:
                "Desarrollo independiente de plataformas web comerciales, e-commerce y sistemas de gestión a medida para clientes reales y proyectos propios.",
            responsibilitiesSummary:
                "Relevamiento directo con clientes, desarrollo Full Stack End-to-End con paneles autoadministrables y despliegue en la nube.",
            responsibilities: [
                "Relevamiento directo con cada cliente para traducir necesidades operativas (ventas, inventario, sorteos, presencia institucional) en soluciones web simples.",
                "Diseño y desarrollo Full Stack de punta a punta: modelado de base de datos, autenticación, catálogos públicos y paneles administrativos (ABM).",
                "Despliegue en la nube, configuración de dominios y mantenimiento evolutivo post-lanzamiento.",
            ],
            impact:
                "Ayudé a comercios y emprendimientos reales a digitalizar procesos manuales mediante aplicaciones rápidas, autoadministrables por sus propios dueños y listas para escalar.",
            technologies: [
                "Next.js",
                "React",
                "TypeScript",
                "Tailwind CSS",
                "Supabase",
                "Firebase",
                "Vercel",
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
            context:
                "Worked as part of the engineering team simultaneously across two live production systems: TornadoStore (multitenant e-commerce platform) and Wise Capital (fintech platform).",
            responsibilitiesSummary:
                "End-to-end Full Stack development, API integrations, Cypress E2E automation, and live production support.",
            responsibilities: [
                "Built and maintained end-to-end Full Stack features, spanning REST APIs and SQL query optimization to React, Angular, and Ionic user interfaces.",
                "Developed a brand-new React shopping cart module from scratch along with logistics and dropshipping API integrations for TornadoStore.",
                "Implemented automated Cypress E2E test suites for web and mobile flows in Wise Capital, while modernizing legacy backoffice modules.",
                "Autonomously resolved critical production incidents, mitigated security vulnerabilities, and managed deployments.",
            ],
            impact:
                "Delivered end-to-end ownership to modernize core modules on live revenue-generating systems without disrupting operations, prevented release regressions through E2E automation, and accelerated delivery cycles using daily AI-Driven workflows.",
            technologies: [
                "Java",
                "Spring Boot",
                "PHP",
                "React",
                "Angular",
                "TypeScript",
                "Ionic",
                "MySQL",
                "Hibernate",
                "Cypress",
                "AI-Driven",
            ],
        },
        {
            id: 2,
            company: "Freelance",
            position: "Full Stack Developer",
            period: "2022 - Present",
            logo: null,
            context:
                "Independent development of custom commercial web platforms, e-commerce stores, and management systems for real-world clients and own ventures.",
            responsibilitiesSummary:
                "Direct client discovery, end-to-end Full Stack development with self-service admin panels, and cloud deployment.",
            responsibilities: [
                "Direct discovery with clients to translate operational needs (sales, inventory, raffles, corporate presence) into intuitive web applications.",
                "End-to-end Full Stack architecture and development: database modeling, authentication, public catalogs, and CRUD admin dashboards.",
                "Cloud deployment, custom domain setup, and ongoing post-launch enhancements.",
            ],
            impact:
                "Helped local businesses and ventures replace manual workflows with fast, self-service digital platforms that owners can manage autonomously and scale over time.",
            technologies: [
                "Next.js",
                "React",
                "TypeScript",
                "Tailwind CSS",
                "Supabase",
                "Firebase",
                "Vercel",
            ],
        },
    ],
}
