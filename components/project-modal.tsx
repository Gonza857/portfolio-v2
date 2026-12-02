"use client"

import { useEffect } from "react"
import Image from "next/image"
import { useLanguageStore } from "@/context/language-context"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, ExternalLink, Github, Sparkles, X } from "lucide-react"
import type { Project } from "@/data/projects"

const translations = {
    es: {
        close: "Cerrar",
        visitProject: "Visitar proyecto",
        viewRepo: "Ver repositorio",
        contextTitle: "Contexto",
        responsibilitiesTitle: "De qué me encargué",
        impactTitle: "Valor aportado",
        technologies: "Tecnologías",
    },
    en: {
        close: "Close",
        visitProject: "Visit project",
        viewRepo: "View repository",
        contextTitle: "Context",
        responsibilitiesTitle: "What I handled",
        impactTitle: "Value delivered",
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
            className="fixed inset-0 bg-black/75 backdrop-blur-xs z-[60] flex items-center justify-center p-4"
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

                    <div className="relative h-56 sm:h-72 overflow-hidden rounded-t-xl bg-neutral-950 border-b border-border/60">
                        <Image
                            src={project.image || "/placeholder.svg"}
                            alt={project.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 672px"
                            className="object-contain"
                        />
                    </div>

                    <div className="p-6 sm:p-8 space-y-6">
                        {/* Encabezado */}
                        <div>
                            <Badge
                                variant="outline"
                                className="mb-2 border-primary/30 text-primary bg-primary/5 text-xs"
                            >
                                {project.category}
                            </Badge>
                            <h2
                                id="project-modal-title"
                                className="text-2xl sm:text-3xl font-bold text-foreground"
                            >
                                {project.title}
                            </h2>
                        </div>

                        {/* 1. Contexto */}
                        <div>
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                                {t.contextTitle}
                            </h3>
                            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
                                {project.context}
                            </p>
                        </div>

                        {/* 2. De qué me encargué */}
                        <div>
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-3">
                                {t.responsibilitiesTitle}
                            </h3>
                            <ul className="space-y-2.5">
                                {project.responsibilities.map((item) => (
                                    <li key={item} className="flex items-start gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                                        <span className="text-neutral-200 text-sm leading-relaxed">
                                            {item}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* 3. Valor aportado */}
                        <div className="bg-primary/10 border-l-2 border-primary rounded-r-lg p-4">
                            <div className="flex items-center gap-2 mb-1.5">
                                <Sparkles className="w-4 h-4 text-primary shrink-0" />
                                <h3 className="text-xs font-semibold uppercase tracking-wider text-primary">
                                    {t.impactTitle}
                                </h3>
                            </div>
                            <p className="text-neutral-200 text-sm leading-relaxed">
                                {project.impact}
                            </p>
                        </div>

                        {/* 4. Tecnologías */}
                        <div>
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-3">
                                {t.technologies}
                            </h3>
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

                        {/* Acciones */}
                        <div className="flex flex-wrap gap-3 pt-2 border-t border-border/60">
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
