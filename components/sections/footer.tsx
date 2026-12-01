"use client"

import { useLanguageStore } from "@/context/language-context"
import { profileData } from "@/data/profile"
import { ExternalLink, Github, Linkedin, Mail } from "lucide-react"

const content = {
    es: {
        madeWith: "Hecho con",
        by: "por",
        rights: "Todos los derechos reservados",
        quickLinks: "Enlaces rápidos",
        language: "Idioma",
    },
    en: {
        madeWith: "Made with",
        by: "by",
        rights: "All rights reserved",
        quickLinks: "Quick links",
        language: "Language",
    },
}

const navigationOptions = {
    es: [
        { href: "#experience", name: "Experiencia" },
        { href: "#projects", name: "Proyectos" },
        { href: "#education", name: "Educación" },
        { href: "#demos", name: "Demos" },
        { href: "#certifications", name: "Certificaciones" },
        { href: "#technologies", name: "Tecnologías" },
    ],
    en: [
        { href: "#experience", name: "Experience" },
        { href: "#projects", name: "Projects" },
        { href: "#education", name: "Education" },
        { href: "#demos", name: "Demos" },
        { href: "#certifications", name: "Certifications" },
        { href: "#technologies", name: "Technologies" },
    ],
}

export function Footer() {
    const { language, setLanguage } = useLanguageStore()
    const t = content[language]
    const options = navigationOptions[language]
    const currentYear = new Date().getFullYear()

    return (
        <footer className="border-t border-neutral-800 bg-neutral-950 py-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {/* Sección de redes sociales */}
                    <div>
                        <h3 className="mb-4 text-sm font-semibold text-primary">Social</h3>
                        <div className="flex gap-4">
                            <a
                                href={profileData.social.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-neutral-400 transition-colors hover:text-primary"
                                aria-label="GitHub"
                            >
                                <Github size={20} />
                            </a>
                            <a
                                href={profileData.social.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-neutral-400 transition-colors hover:text-primary"
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={20} />
                            </a>
                            <a
                                href={`mailto:${profileData.social.email}`}
                                className="text-neutral-400 transition-colors hover:text-primary"
                                aria-label="Email"
                            >
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Sección de enlaces rápidos */}
                    <div>
                        <h3 className="mb-4 text-sm font-semibold text-primary">{t.quickLinks}</h3>
                        <nav className="grid grid-cols-2 gap-2">
                            {options.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-primary"
                                >
                                    <ExternalLink size={14} />
                                    {item.name}
                                </a>
                            ))}
                        </nav>
                    </div>

                    {/* Idioma */}
                    <div>
                        <h3 className="mb-4 text-sm font-semibold text-primary">{t.language}</h3>
                        <div
                            role="group"
                            aria-label="Selector de idioma"
                            className="w-fit flex items-center border border-border rounded-lg p-1 bg-muted/60"
                        >
                            <button
                                onClick={() => setLanguage("es")}
                                className={`px-2.5 py-1 text-xs font-medium transition cursor-pointer rounded-md ${
                                    language === "es"
                                        ? "bg-primary text-primary-foreground"
                                        : "text-neutral-400 hover:text-foreground"
                                }`}
                            >
                                ES
                            </button>
                            <button
                                onClick={() => setLanguage("en")}
                                className={`px-2.5 py-1 text-xs font-medium transition cursor-pointer rounded-md ${
                                    language === "en"
                                        ? "bg-primary text-primary-foreground"
                                        : "text-neutral-400 hover:text-foreground"
                                }`}
                            >
                                EN
                            </button>
                        </div>
                    </div>
                </div>

                {/* Barra inferior de copyright */}
                <div className="mt-10 pt-6 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
                    <p className="text-xs text-neutral-500">
                        © {currentYear} {profileData.name}. {t.rights}.
                    </p>
                    <p className="text-sm text-neutral-400">
                        {t.madeWith} <span className="text-primary">❤</span> {t.by}{" "}
                        <span className="font-semibold text-primary">{profileData.name}</span>
                    </p>
                </div>
            </div>
        </footer>
    )
}
