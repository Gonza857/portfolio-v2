"use client"

import Image from "next/image"
import { useLanguageStore } from "@/context/language-context"
import { Card } from "@/components/ui/card"
import { educationData } from "@/data/education"
import { GraduationCap } from "lucide-react"

const translations = {
    es: { title: "Educación" },
    en: { title: "Education" },
}

export function Education() {
    const { language } = useLanguageStore()
    const t = translations[language]
    const data = educationData[language]

    return (
        <section id="education" className="py-20 px-4">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground">{t.title}</h2>

                <div className="space-y-6">
                    {data.map((edu) => (
                        <Card key={edu.id} className="p-6 hover:border-primary/35 transition">
                            <div className="flex gap-4">
                                <div className="shrink-0">
                                    {edu.logo ? (
                                        <Image
                                            src={edu.logo}
                                            alt={edu.school}
                                            width={64}
                                            height={64}
                                            className="w-16 h-16 object-contain rounded"
                                        />
                                    ) : (
                                        <div className="w-16 h-16 bg-accent/10 rounded flex items-center justify-center">
                                            <GraduationCap size={32} className="text-accent" />
                                        </div>
                                    )}
                                </div>

                                <div className="flex-1">
                                    <div className="flex flex-col md:flex-row justify-between items-start gap-1 mb-1">
                                        <h3 className="text-xl font-semibold text-foreground">
                                            {edu.degree}
                                        </h3>
                                        <span className="text-sm text-neutral-400">{edu.period}</span>
                                    </div>
                                    <p className="text-accent font-medium mb-1">{edu.school}</p>
                                    <p className="text-neutral-400 text-sm">{edu.details}</p>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
