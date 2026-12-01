import type { Language } from "@/context/language-context"

export interface TechnologiesByCategory {
    frontend: string[]
    backend: string[]
    databases: string[]
    tools: string[]
}

export const technologiesData: Record<Language, TechnologiesByCategory> = {
    es: {
        frontend: ["React.js", "Next.js", "Angular", "TypeScript", "Tailwind CSS", "Cypress"],
        backend: ["Java", "Spring Boot", "PHP", "C#", ".NET", "Node.js", "Express"],
        databases: ["PostgreSQL", "MySQL", "SQL Server", "Firebase", "Hibernate", "Entity Framework", "Prisma"],
        tools: ["Git", "GitHub", "GitLab", "Figma", "Vercel, Codex, IA, Agentes"],
    },
    en: {
        frontend: ["React.js", "Next.js", "Angular", "TypeScript", "Tailwind CSS", "Cypress"],
        backend: ["Java", "Spring Boot", "C#", ".NET", "Node.js", "Express"],
        databases: ["PostgreSQL", "MySQL", "SQL Server", "Firebase", "Hibernate", "Entity Framework", "Prisma"],
        tools: ["Git", "GitHub", "GitLab", "Figma", "Vercel"],
    },
}
