"use client"

import { useState } from "react"
import Image from "next/image"
import { useLanguageStore } from "@/context/language-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ProjectModal } from "@/components/project-modal"
import { projectsData } from "@/data/projects"
import { ExternalLink, Github } from "lucide-react"

const translations = {
    es: {
        title: "Proyectos Principales",
        viewDetails: "Ver detalles",
        visitSite: "Visitar sitio",
        viewRepo: "Ver repositorio",
    },
    en: {
        title: "Main Projects",
        viewDetails: "View details",
        visitSite: "Visit site",
        viewRepo: "View repository",
    },
}

export function Projects() {
    const { language } = useLanguageStore()
    const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null)
    const t = translations[language]
    const data = projectsData[language]

    const selectedProject =
        selectedProjectId !== null
            ? data.find((project) => project.id === selectedProjectId) ?? null
            : null

    return (
        <section id="projects" className="py-20 px-4">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">{t.title}</h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {data.map((project) => (
                        <Card
                            key={project.id}
                            className="overflow-hidden hover:border-primary/40 hover:shadow-lg transition bg-card py-0 gap-0 flex flex-col h-full"
                        >
                            <div className="relative h-52 overflow-hidden bg-neutral-950/60 border-b border-border/60">
                                <Image
                                    src={project.image || "/placeholder.svg"}
                                    alt={project.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-contain hover:scale-105 transition duration-300"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <Badge
                                    variant="outline"
                                    className="mb-2.5 border-primary/30 text-primary bg-primary/5 text-[11px]"
                                >
                                    {project.category}
                                </Badge>
                                <h3 className="text-xl font-semibold text-foreground mb-2">
                                    {project.title}
                                </h3>
                                <p className="text-neutral-300 text-sm mb-4 leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.technologies.map((tech) => (
                                        <Badge
                                            key={tech}
                                            variant="secondary"
                                            className="bg-accent/15 text-accent border-accent/20 rounded"
                                        >
                                            {tech}
                                        </Badge>
                                    ))}
                                </div>

                                <div className="mt-auto flex gap-2">
                                    <Button
                                        size="sm"
                                        variant="default"
                                        className="flex-1 cursor-pointer font-medium"
                                        onClick={() => setSelectedProjectId(project.id)}
                                    >
                                        {t.viewDetails}
                                    </Button>
                                    {project.github && (
                                        <Button
                                            size="sm"
                                            variant="secondary"
                                            asChild
                                            className="w-10 hover:text-primary"
                                        >
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`${t.viewRepo}: ${project.title}`}
                                            >
                                                <Github className="w-4 h-4" />
                                            </a>
                                        </Button>
                                    )}
                                    {project.link && (
                                        <Button
                                            size="sm"
                                            variant="secondary"
                                            asChild
                                            className="w-10 hover:text-primary"
                                        >
                                            <a
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`${t.visitSite}: ${project.title}`}
                                            >
                                                <ExternalLink className="w-4 h-4" />
                                            </a>
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>

            {selectedProject && (
                <ProjectModal
                    project={selectedProject}
                    onClose={() => setSelectedProjectId(null)}
                />
            )}
        </section>
    )
}
