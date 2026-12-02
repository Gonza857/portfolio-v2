"use client"

import { useLanguageStore } from "@/context/language-context"
import { technologiesData, type TechnologiesByCategory } from "@/data/technologies"
import { TechIcon } from "@/components/tech-icon"

const translations = {
    es: {
        title: "Tecnologías",
        frontend: "Frontend",
        backend: "Backend",
        databases: "Bases de datos",
        tools: "Herramientas",
    },
    en: {
        title: "Technologies",
        frontend: "Frontend",
        backend: "Backend",
        databases: "Databases",
        tools: "Tools",
    },
}

const categories: (keyof TechnologiesByCategory)[] = [
    "frontend",
    "backend",
    "databases",
    "tools",
]

export function Technologies() {
    const { language } = useLanguageStore()
    const t = translations[language]
    const data = technologiesData[language]

    return (
        <section id="technologies" className="py-20 px-4 bg-[#131822] border-y border-border/70">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">{t.title}</h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 lg:gap-12">
                    {categories.map((category) => (
                        <div key={category}>
                            <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-4 sm:mb-6">
                                {t[category]}
                            </h3>
                            <div className="space-y-2">
                                {data[category].map((tech) => (
                                    <div
                                        key={tech}
                                        className="group p-2.5 sm:p-3 bg-primary/15 border border-primary/25 rounded-lg text-foreground font-medium text-xs sm:text-sm hover:bg-primary/35 transition flex items-center gap-2.5"
                                    >
                                        <TechIcon
                                            name={tech}
                                            className="w-4 h-4 text-primary group-hover:text-foreground transition-colors shrink-0"
                                        />
                                        <span className="truncate">{tech}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
