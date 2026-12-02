import type { Language } from "@/context/language-context"

export interface SocialLinks {
    github: string
    linkedin: string
    email: string
}

export interface HeroContent {
    salute: string
    title: string
    subtitle: string
    description: string
    cta: string
    copyEmail: string
    emailCopied: string
}

export const profileData: {
    name: string
    location: Record<Language, string>
    social: SocialLinks
    cv: Record<Language, string>
    hero: Record<Language, HeroContent>
} = {
    name: "Gonzalo Ramos",
    location: {
        es: "Buenos Aires, Argentina",
        en: "Buenos Aires, Argentina",
    },
    social: {
        github: "https://github.com/Gonza857",
        linkedin: "https://www.linkedin.com/in/gonzaloramos-webdev/",
        email: "gonzaloalexramos@gmail.com",
    },
    cv: {
        es: "/CV--RAMOS-GONZALO-ES.pdf",
        en: "/CV--RAMOS-GONZALO-EN.pdf",
    },
    hero: {
        es: {
            salute: "Bienvenido",
            title: "Hola, soy Gonzalo",
            subtitle: "Full Stack Developer",
            description:
                "Desarrollador Full Stack con fuerte orientación al Backend. Diseño y construyo aplicaciones web escalables, APIs robustas y sistemas pensados para operaciones reales en producción, combinando bases técnicas sólidas con flujos de trabajo potenciados por IA.",
            cta: "Ver mis proyectos",
            copyEmail: "Copiar email",
            emailCopied: "¡Email copiado!",
        },
        en: {
            salute: "Welcome",
            title: "Hi, I'm Gonzalo",
            subtitle: "Full Stack Developer",
            description:
                "Full Stack Developer with a strong Backend focus. I design and build scalable web applications, robust APIs, and systems tailored for real-world production operations, combining solid engineering foundations with AI-powered workflows.",
            cta: "View my projects",
            copyEmail: "Copy email",
            emailCopied: "Email copied!",
        },
    },
}
