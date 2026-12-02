"use client"

import { useState } from "react"
import Image from "next/image"
import { useLanguageStore } from "@/context/language-context"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { experienceData, type ExperienceItem } from "@/data/experience"
import { Briefcase, CheckCircle2, ChevronDown, Sparkles } from "lucide-react"

const MOBILE_VISIBLE_TECHS = 5

const translations = {
    es: {
        title: "Experiencia Profesional",
        responsibilitiesTitle: "De qué me encargué",
        impactTitle: "Valor aportado",
        showDetails: "Ver detalle",
        hideDetails: "Ocultar",
        moreTechs: (count: number) => `... +${count} más`,
        lessTechs: "Ver menos",
    },
    en: {
        title: "Professional Experience",
        responsibilitiesTitle: "What I handled",
        impactTitle: "Value delivered",
        showDetails: "Show details",
        hideDetails: "Hide",
        moreTechs: (count: number) => `... +${count} more`,
        lessTechs: "Show less",
    },
}

function ExperienceCard({
    exp,
    t,
}: {
    exp: ExperienceItem
    t: (typeof translations)["es"]
}) {
    const [expandedResponsibilities, setExpandedResponsibilities] = useState(false)
    const [expandedTechs, setExpandedTechs] = useState(false)

    const hiddenTechCount = exp.technologies.length - MOBILE_VISIBLE_TECHS
    const visibleMobileTechs = expandedTechs
        ? exp.technologies
        : exp.technologies.slice(0, MOBILE_VISIBLE_TECHS)

    return (
        <Card className="p-5 sm:p-8 hover:border-primary/35 hover:shadow-md transition gap-5 sm:gap-6">
            {/* 1. Encabezado */}
            <div className="flex gap-4 items-center">
                <div className="shrink-0">
                    {exp.logo ? (
                        <Image
                            src={exp.logo}
                            alt={exp.company}
                            width={64}
                            height={64}
                            className="w-14 h-14 sm:w-16 sm:h-16 object-contain rounded"
                        />
                    ) : (
                        <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary/10 rounded-lg flex items-center justify-center border border-primary/20">
                            <Briefcase size={26} className="text-primary" />
                        </div>
                    )}
                </div>

                <div className="flex-1">
                    <div className="flex flex-col md:flex-row justify-between md:items-center gap-1">
                        <div>
                            <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                                {exp.position}
                            </h3>
                            <p className="text-primary font-medium text-sm sm:text-base">
                                {exp.company}
                            </p>
                        </div>
                        <span className="text-xs sm:text-sm text-neutral-400 font-medium">
                            {exp.period}
                        </span>
                    </div>
                </div>
            </div>

            {/* 2. Contexto */}
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
                {exp.context}
            </p>

            {/* 3. De qué me encargué */}
            <div>
                <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                        {t.responsibilitiesTitle}
                    </h4>
                    <button
                        type="button"
                        onClick={() => setExpandedResponsibilities((prev) => !prev)}
                        aria-expanded={expandedResponsibilities}
                        className="md:hidden inline-flex items-center gap-1 text-xs font-medium text-primary hover:text-primary/80 transition cursor-pointer"
                    >
                        {expandedResponsibilities ? t.hideDetails : t.showDetails}
                        <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                expandedResponsibilities ? "rotate-180" : ""
                            }`}
                        />
                    </button>
                </div>

                {/* Vista Mobile: oración corta + desplegable */}
                <div className="md:hidden space-y-3">
                    <p className="text-neutral-200 text-sm leading-relaxed">
                        {exp.responsibilitiesSummary}
                    </p>

                    {expandedResponsibilities && (
                        <ul className="space-y-2.5 pt-2 border-t border-border/60">
                            {exp.responsibilities.map((item) => (
                                <li key={item} className="flex items-start gap-2.5">
                                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                                    <span className="text-neutral-300 text-sm leading-relaxed">
                                        {item}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Vista Escritorio: lista completa */}
                <ul className="hidden md:block space-y-2.5">
                    {exp.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                            <span className="text-neutral-200 text-sm leading-relaxed">
                                {item}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* 4. Valor aportado */}
            <div className="bg-primary/10 border-l-2 border-primary rounded-r-lg p-4">
                <div className="flex items-center gap-2 mb-1.5">
                    <Sparkles className="w-4 h-4 text-primary shrink-0" />
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">
                        {t.impactTitle}
                    </h4>
                </div>
                <p className="text-neutral-200 text-sm leading-relaxed">
                    {exp.impact}
                </p>
            </div>

            {/* 5. Tecnologías (Mobile: 2 líneas + "... +N más" | Escritorio: todas) */}
            <div className="flex md:hidden flex-wrap gap-2">
                {visibleMobileTechs.map((tech) => (
                    <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-primary/15 text-primary border-primary/20 px-3 py-1"
                    >
                        {tech}
                    </Badge>
                ))}
                {hiddenTechCount > 0 && (
                    <button
                        type="button"
                        onClick={() => setExpandedTechs((prev) => !prev)}
                        aria-expanded={expandedTechs}
                        className="inline-flex items-center rounded-full border border-border bg-muted/60 hover:bg-muted px-3 py-1 text-xs font-medium text-neutral-300 transition cursor-pointer"
                    >
                        {expandedTechs ? t.lessTechs : t.moreTechs(hiddenTechCount)}
                    </button>
                )}
            </div>

            <div className="hidden md:flex flex-wrap gap-2">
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
        </Card>
    )
}

export function Experience() {
    const { language } = useLanguageStore()
    const t = translations[language]
    const data = experienceData[language]

    return (
        <section id="experience" className="py-20 px-4 bg-[#131822] border-y border-border/70">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">{t.title}</h2>

                <div className="space-y-6">
                    {data.map((exp) => (
                        <ExperienceCard key={exp.id} exp={exp} t={t} />
                    ))}
                </div>
            </div>
        </section>
    )
}
