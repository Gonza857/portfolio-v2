import type { Language } from "@/context/language-context"

export interface Project {
    id: number
    title: string
    description: string
    details: string
    image: string
    technologies: string[]
    link: string
    github?: string
}

export const projectsData: Record<Language, Project[]> = {
    es: [
        {
            id: 0,
            title: "Vitrino App",
            description:
                "Catálogo web interactivo con arquitectura modular orientado a productos digitales, complementado con panel administrativo para gestión centralizada de inventario, categorización, control de stock y funcionalidades con IA.",
            image: "/projects/garretgames.png",
            technologies: ["Next.js", "TypeScript", "Zustand", "Supabase", "Tailwind CSS", "Vercel", "IA"],
            link: "https://garretgamespsapp.vercel.app/",
            details:
                "Plataforma de catálogo online desarrollada con Next.js, TypeScript y Supabase.\n\nCuenta con una arquitectura modular orientada a productos digitales, panel administrativo para gestión centralizada de inventario, categorización y control de stock, e integración de herramientas de IA.",
        },
        {
            id: 1,
            title: "Neocivita",
            description:
                "Videojuego web para construir una ciudad sostenible con el medio ambiente y también para aprender y concientizar sobre el medio ambiente. Desarrollo en equipo.",
            image: "/projects/neocivita.png",
            technologies: [
                "Vite",
                "TypeScript",
                "Phaser.js",
                "Zustand",
                ".NET API",
                "SignalR",
                "Entity Framework",
                "PostgreSQL",
                "Azure",
                "Render",
                "Vercel",
                "TDD",
            ],
            link: "https://front-civita.vercel.app/",
            details:
                "Si deseas ver más detalles, enviame un correo y te levanto el servidor para poder jugar.",
        },
        {
            id: 2,
            title: "Las Breñas",
            description:
                "E-commerce realizado para un almacén. Incluye parte administrativa con gestor de stock de productos, pedidos y categorías. Desarrollo en equipo.",
            image: "/projects/brenas.png",
            technologies: ["Next.js", "Firebase", "TailwindCSS"],
            link: "https://lasbrenas.net",
            details:
                "E-commerce realizado para un almacén. Incluye parte administrativa con gestor de stock de productos, pedidos y categorías.",
        },
        {
            id: 3,
            title: "GBM Ingeniería y Ambiente",
            description:
                "Sitio web informativo desarrollado para una consultora de ingeniería y ambiente. Desarrollo en equipo.",
            image: "/projects/gbm.png",
            technologies: ["React.js"],
            link: "https://gbm-ingenieria-ambiente.vercel.app/",
            details:
                "Sitio web informativo desarrollado para una consultora de ingeniería y ambiente.",
        },
    ],
    en: [
        {
            id: 0,
            title: "Vitrino App",
            description:
                "Interactive web catalog with a modular architecture focused on digital products, paired with an admin dashboard for centralized inventory, categorization, stock control, and AI-powered features.",
            image: "/projects/garretgames.png",
            technologies: ["Next.js", "TypeScript", "Zustand", "Supabase", "Tailwind CSS", "Vercel", "AI"],
            link: "https://garretgamespsapp.vercel.app/",
            details:
                "Online catalog platform built with Next.js, TypeScript, and Supabase.\n\nFeatures a modular architecture tailored for digital products, an admin dashboard for centralized inventory, categorization, and stock control, and AI integration.",
        },
        {
            id: 1,
            title: "Neocivita",
            description:
                "Web game focused on building an environmentally sustainable city, designed to educate and raise awareness about environmental issues. Team project.",
            image: "/projects/neocivita.png",
            technologies: [
                "Vite",
                "TypeScript",
                "Phaser.js",
                "Zustand",
                ".NET API",
                "SignalR",
                "Entity Framework",
                "PostgreSQL",
                "Azure",
                "Render",
                "Vercel",
                "TDD",
            ],
            link: "https://front-civita.vercel.app/",
            details:
                "If you'd like to see more details, send me an email and I'll spin up the server so you can play.",
        },
        {
            id: 2,
            title: "Las Breñas",
            description:
                "E-commerce developed for a local grocery store. Includes an administrative section with inventory, order, and category management. Team project.",
            image: "/projects/brenas.png",
            technologies: ["Next.js", "Firebase", "TailwindCSS"],
            link: "https://lasbrenas.net",
            details:
                "E-commerce developed for a local grocery store. Includes an administrative section with inventory, order, and category management.",
        },
        {
            id: 3,
            title: "GBM Ingeniería y Ambiente",
            description:
                "Informational website developed for an engineering and environmental consulting firm. Team project.",
            image: "/projects/gbm.png",
            technologies: ["React.js"],
            link: "https://gbm-ingenieria-ambiente.vercel.app/",
            details:
                "Informational website developed for an engineering and environmental consulting firm.",
        },
    ],
}
