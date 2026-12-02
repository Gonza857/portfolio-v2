import type { Language } from "@/context/language-context"

export interface TechnologiesByCategory {
    frontend: string[]
    backend: string[]
    databases: string[]
    tools: string[]
}

export const technologiesData: Record<Language, TechnologiesByCategory> = {
    es: {
        frontend: ["React.js", "Next.js", "Angular", "Ionic", "TypeScript", "Tailwind CSS"],
        backend: ["Java", "Spring Boot", "PHP", "C#", ".NET", "Node.js", "Express"],
        databases: [
            "PostgreSQL",
            "MySQL",
            "SQL Server",
            "Supabase",
            "Firebase",
            "Hibernate",
            "Entity Framework",
            "Prisma",
        ],
        tools: [
            "Git",
            "GitHub",
            "GitLab",
            "Postman",
            "Cypress",
            "JUnit",
            "Vercel",
            "Figma",
            "Codex",
            "Antigravity",
            "Agentes de IA",
        ],
    },
    en: {
        frontend: ["React.js", "Next.js", "Angular", "Ionic", "TypeScript", "Tailwind CSS"],
        backend: ["Java", "Spring Boot", "PHP", "C#", ".NET", "Node.js", "Express"],
        databases: [
            "PostgreSQL",
            "MySQL",
            "SQL Server",
            "Supabase",
            "Firebase",
            "Hibernate",
            "Entity Framework",
            "Prisma",
        ],
        tools: [
            "Git",
            "GitHub",
            "GitLab",
            "Postman",
            "Cypress",
            "JUnit",
            "Vercel",
            "Figma",
            "Codex",
            "Antigravity",
            "AI Agents",
        ],
    },
}
