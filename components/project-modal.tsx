"use client"

import { useEffect } from "react"
import Image from "next/image"
import { useLanguageStore } from "@/context/language-context"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, X } from "lucide-react"
import type { Project } from "@/data/projects"

const translations = {
    es: {
        close: "Cerrar",
        visitProject: "Visitar proyecto",
        viewRepo: "Ver repositorio",
        technologies: "Tecnologías",
    },
    en: {
        close: "Close",
        visitProject: "Visit project",
        viewRepo: "View repository",
        technologies: "Technologies",
    },
}

interface ProjectModalProps {
    project: Project
    onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
    const { language } = useLanguageStore()
    const t = translations[language]

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose()
        }
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = "hidden"
        window.addEventListener("keydown", handleKeyDown)

        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener("keydown", handleKeyDown)
        }
    }, [onClose])

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 bg-black/70 backdrop-blur-xs z-[60] flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div
                className="bg-card border border-border rounded-xl max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="relative">
                    <button
                        onClick={onClose}
                        aria-label={t.close}
                        className="absolute top-3 right-3 p-2 bg-background/80 hover:bg-muted text-foreground rounded-lg transition z-10 cursor-pointer border border-border"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    <div className="relative h-64 sm:h-80 overflow-hidden rounded-t-xl bg-neutral-950">
                        <Image
                            src={project.image || "/placeholder.svg"}
                            alt={project.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 672px"
                            className="object-contain"
                        />
                    </div>

                    <div className="p-6 sm:p-8">
                        <h2 id="project-modal-title" className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                            {project.title}
                        </h2>
                        <p className="text-neutral-300 text-base sm:text-lg leading-relaxed whitespace-pre-line mb-6">
                            {project.details}
                        </p>

                        <div className="mb-6">
                            <h3 className="font-semibold text-foreground mb-3">{t.technologies}:</h3>
                            <div className="flex flex-wrap gap-2">
                                {project.technologies.map((tech) => (
                                    <Badge
                                        key={tech}
                                        variant="secondary"
                                        className="bg-primary/15 text-primary border-primary/20 px-3 py-1 text-xs"
                                    >
                                        {tech}
                                    </Badge>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <Button onClick={onClose} variant="secondary" className="cursor-pointer">
                                {t.close}
                            </Button>
                            {project.github && (
                                <Button variant="outline" asChild className="gap-2">
                                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                                        <Github className="w-4 h-4" />
                                        {t.viewRepo}
                                    </a>
                                </Button>
                            )}
                            {project.link && (
                                <Button asChild className="gap-2">
                                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                                        <ExternalLink className="w-4 h-4" />
                                        {t.visitProject}
                                    </a>
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
