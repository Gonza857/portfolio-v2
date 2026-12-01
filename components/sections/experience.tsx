"use client"

import Image from "next/image"
import { useLanguageStore } from "@/context/language-context"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { experienceData } from "@/data/experience"
import { Briefcase } from "lucide-react"

const translations = {
    es: { title: "Experiencia Profesional" },
    en: { title: "Professional Experience" },
}

export function Experience() {
    const { language } = useLanguageStore()
    const t = translations[language]
    const data = experienceData[language]

    return (
        <section id="experience" className="py-20 px-4 bg-slate-800">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">{t.title}</h2>

                <div className="space-y-6">
                    {data.map((exp) => (
                        <Card key={exp.id} className="p-6 hover:shadow-md transition gap-5">
                            <div className="flex gap-4 items-center">
                                <div className="shrink-0">
                                    {exp.logo ? (
                                        <Image
                                            src={exp.logo}
                                            alt={exp.company}
                                            width={64}
                                            height={64}
                                            className="w-16 h-16 object-contain rounded"
                                        />
                                    ) : (
                                        <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center border border-primary/20">
                                            <Briefcase size={28} className="text-primary" />
                                        </div>
                                    )}
                                </div>

                                <div className="flex-1">
                                    <div className="flex flex-col md:flex-row justify-between md:items-center gap-1">
                                        <div>
                                            <h3 className="text-xl font-semibold text-foreground">
                                                {exp.position}
                                            </h3>
                                            <p className="text-primary font-medium">{exp.company}</p>
                                        </div>
                                        <span className="text-sm text-neutral-400 font-medium">
                                            {exp.period}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {exp.projects && exp.projects.length > 0 && (
                                <div className="space-y-6">
                                    {exp.projects.map((project) => (
                                        <div
                                            key={project.name}
                                            className="border-l-2 border-primary/40 pl-4 space-y-3"
                                        >
                                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2">
                                                <h4 className="text-base font-semibold text-foreground">
                                                    {project.name}
                                                </h4>
                                                <div className="flex flex-wrap gap-1.5">
                                                    {project.technologies.map((tech) => (
                                                        <Badge
                                                            key={tech}
                                                            variant="secondary"
                                                            className="bg-primary/15 text-primary border-primary/20 px-2.5 py-0.5 text-xs"
                                                        >
                                                            {tech}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>

                                            <ul className="list-disc list-outside ml-5 text-neutral-300 text-sm space-y-1.5 leading-relaxed">
                                                {project.highlights.map((item) => (
                                                    <li key={item.label ?? item.text}>
                                                        {item.label && (
                                                            <span className="font-semibold text-foreground">
                                                                {item.label}:{" "}
                                                            </span>
                                                        )}
                                                        {item.text}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {exp.highlights && exp.highlights.length > 0 && (
                                <ul className="list-disc list-outside ml-5 text-neutral-300 text-sm space-y-2 leading-relaxed">
                                    {exp.highlights.map((item) => (
                                        <li key={item.label ?? item.text}>
                                            {item.label && (
                                                <span className="font-semibold text-foreground">
                                                    {item.label}:{" "}
                                                </span>
                                            )}
                                            {item.text}
                                        </li>
                                    ))}
                                </ul>
                            )}

                            {exp.technologies && exp.technologies.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {exp.technologies.map((tech) => (
                                        <Badge
                                            key={tech}
                                            variant="secondary"
                                            className="bg-primary/15 text-primary border-primary/20 px-3 py-1"
                                        >
                                            {tech}
                                        </Badge>
                                    ))}
                                </div>
                            )}
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
