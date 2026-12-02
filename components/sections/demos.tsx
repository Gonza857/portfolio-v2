"use client"

import { useLanguageStore } from "@/context/language-context"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { demosData } from "@/data/demos"
import { ExternalLink, Github } from "lucide-react"

const translations = {
    es: {
        title: "Proyectos de Práctica",
        viewRepo: "Ver repositorio",
        viewDemo: "Ver demo",
    },
    en: {
        title: "Practice Projects",
        viewRepo: "View repository",
        viewDemo: "View demo",
    },
}

export function Demos() {
    const { language } = useLanguageStore()
    const t = translations[language]
    const data = demosData[language]

    return (
        <section id="demos" className="py-20 px-4">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">{t.title}</h2>

                <div className="grid md:grid-cols-3 gap-6">
                    {data.map((demo) => (
                        <Card
                            key={demo.id}
                            className="p-6 bg-card hover:border-primary/40 hover:shadow-md transition flex flex-col h-full gap-2"
                        >
                            <h3 className="text-lg font-semibold text-foreground mb-1">
                                {demo.title}
                            </h3>
                            <p className="text-neutral-300 text-sm mb-4 grow leading-relaxed">
                                {demo.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {demo.technologies.map((tech) => (
                                    <Badge
                                        key={tech}
                                        variant="secondary"
                                        className="bg-accent/15 text-accent border-accent/20 rounded"
                                    >
                                        {tech}
                                    </Badge>
                                ))}
                            </div>

                            {(demo.github || demo.link) && (
                                <div className="flex items-center justify-between pt-4 border-t border-border/70">
                                    {demo.github && (
                                        <a
                                            href={demo.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition"
                                        >
                                            <Github size={16} />
                                            <span className="text-xs font-medium">{t.viewRepo}</span>
                                        </a>
                                    )}
                                    {demo.link && (
                                        <a
                                            href={demo.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition"
                                        >
                                            <ExternalLink size={16} />
                                            <span className="text-xs font-medium">{t.viewDemo}</span>
                                        </a>
                                    )}
                                </div>
                            )}
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
