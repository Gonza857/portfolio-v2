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
}

export const profileData: {
    name: string
    social: SocialLinks
    cv: Record<Language, string>
    hero: Record<Language, HeroContent>
} = {
    name: "Gonzalo Ramos",
    social: {
        github: "https://github.com/Gonza857",
        linkedin: "https://linkedin.com", // TODO: Reemplazar con tu URL real de LinkedIn
        email: "tu@email.com", // TODO: Reemplazar con tu email real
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
                "Me dedico a crear aplicaciones web modernas, accesibles y funcionales. Mi enfoque en el desarrollo está en el backend. En este portfolio vas a encontrar algunos de mis proyectos, tecnologías que manejo y lo que estoy aprendiendo.",
            cta: "Ver mis proyectos",
        },
        en: {
            salute: "Welcome",
            title: "Hi, I'm Gonzalo",
            subtitle: "Full Stack Developer",
            description:
                "I build modern, accessible, and functional web applications, with a strong focus on backend development. In this portfolio, you'll find some of my projects, the technologies I work with, and what I'm currently learning.",
            cta: "View my projects",
        },
    },
}
