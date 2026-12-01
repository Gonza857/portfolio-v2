import type { Language } from "@/context/language-context"

export interface Demo {
    id: number
    title: string
    description: string
    technologies: string[]
    github?: string
    link?: string
}

export const demosData: Record<Language, Demo[]> = {
    es: [
        {
            id: 1,
            title: "Truco",
            description: "Aplicación para jugar al truco entre 2 jugadores. Proyecto en equipo.",
            technologies: ["Java", "Spring", "Hibernate", "MySQL", "Thymeleaf", "Tailwind CSS"],
            github: "https://github.com/LukasGava/truco_tallerweb2",
        },
        {
            id: 2,
            title: "Preguntones",
            description:
                "Sitio web para jugar preguntas y respuestas (Preguntados) realizado con arquitectura Modelo Vista Controlador. Bibliotecas: Mailer, Gráficos, PDF. Proyecto en equipo.",
            technologies: ["PHP", "MySQL", "Mustache"],
            github: "https://github.com/lorenzo-noceda/PW2-Preguntones",
        },
        {
            id: 3,
            title: "AvengersLens",
            description: "Aplicación web para reconocer Avengers usando Machine Learning. Proyecto en equipo.",
            technologies: [".NET", "Entity Framework", "SQL Server", "ML.NET", "Razor"],
            github: "https://github.com/avrilsandoval12/pw3-avengerslens",
        },
        {
            id: 4,
            title: "E-Commerce",
            description:
                "Sitio web de e-commerce para hacer pedidos de productos. Incluye sección administrativa. Proyecto en equipo.",
            technologies: ["Angular", "Node.js", "Express", "Prisma", "PostgreSQL"],
            github: "https://github.com/Gonza857/twii-ecommerce",
        },
        {
            id: 5,
            title: "Pokedex",
            description: "ABM de Pokémones.",
            technologies: ["PHP", "MySQL", "Mustache"],
            github: "https://github.com/Gonza857/pokedex-pw2",
        },
    ],
    en: [
        {
            id: 1,
            title: "Truco",
            description: "Application to play Truco (card game) between 2 players. Team project.",
            technologies: ["Java", "Spring", "Hibernate", "MySQL", "Thymeleaf", "Tailwind CSS"],
            github: "https://github.com/LukasGava/truco_tallerweb2",
        },
        {
            id: 2,
            title: "Preguntones",
            description:
                "Trivia game website built with Model-View-Controller (MVC) architecture. Libraries: Mailer, Charts, PDF. Team project.",
            technologies: ["PHP", "MySQL", "Mustache"],
            github: "https://github.com/lorenzo-noceda/PW2-Preguntones",
        },
        {
            id: 3,
            title: "AvengersLens",
            description: "Web application to recognize Avengers characters using Machine Learning. Team project.",
            technologies: [".NET", "Entity Framework", "SQL Server", "ML.NET", "Razor"],
            github: "https://github.com/avrilsandoval12/pw3-avengerslens",
        },
        {
            id: 4,
            title: "E-Commerce",
            description:
                "E-commerce website for product ordering. Includes an administrative section. Team project.",
            technologies: ["Angular", "Node.js", "Express", "Prisma", "PostgreSQL"],
            github: "https://github.com/Gonza857/twii-ecommerce",
        },
        {
            id: 5,
            title: "Pokedex",
            description: "Pokémon CRUD application.",
            technologies: ["PHP", "MySQL", "Mustache"],
            github: "https://github.com/Gonza857/pokedex-pw2",
        },
    ],
}
