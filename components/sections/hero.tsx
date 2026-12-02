"use client"

import { useState } from "react"
import Image from "next/image"
import { useLanguageStore } from "@/context/language-context"
import { Button } from "@/components/ui/button"
import { Check, Github, Linkedin, Mail, MapPin } from "lucide-react"
import { profileData } from "@/data/profile"

export function Hero() {
    const { language } = useLanguageStore()
    const [copied, setCopied] = useState(false)
    const t = profileData.hero[language]

    const scrollToProjects = () => {
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
    }

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profileData.social.email)
            setCopied(true)
            setTimeout(() => setCopied(false), 2500)
        } catch {
            window.location.href = `mailto:${profileData.social.email}`
        }
    }

    return (
        <section id="hero" className="pt-32 pb-20 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="w-full grid md:grid-cols-2 gap-12 items-center">
                    {/* Photo */}
                    <div className="flex justify-center">
                        <div className="w-64 h-64 rounded-xl bg-neutral-800 overflow-hidden shadow-lg border border-border">
                            <Image
                                src="/me.jpg"
                                alt={profileData.name}
                                width={512}
                                height={512}
                                priority
                                unoptimized
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-6 w-full m-0">
                        <div>
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-medium mb-3">
                                <MapPin className="w-3.5 h-3.5" />
                                <span>{profileData.location[language]}</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                                {t.title}
                            </h1>
                            <p className="text-2xl text-accent font-semibold mt-2">{t.subtitle}</p>
                        </div>

                        <p className="text-neutral-300 text-base sm:text-lg leading-relaxed">
                            {t.description}
                        </p>

                        <div className="flex flex-wrap gap-3 pt-2">
                            <Button
                                size="lg"
                                onClick={scrollToProjects}
                                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold cursor-pointer"
                            >
                                {t.cta}
                            </Button>

                            <Button size="lg" variant="outline" asChild>
                                <a
                                    href={profileData.social.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex gap-2 text-foreground hover:text-primary"
                                >
                                    <Linkedin className="w-5 h-5" />
                                    LinkedIn
                                </a>
                            </Button>

                            <Button size="lg" variant="outline" asChild>
                                <a
                                    href={profileData.social.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex gap-2 text-foreground hover:text-primary"
                                >
                                    <Github className="w-5 h-5" />
                                    GitHub
                                </a>
                            </Button>

                            <Button
                                size="lg"
                                variant="outline"
                                type="button"
                                onClick={handleCopyEmail}
                                title={profileData.social.email}
                                className={`flex gap-2 cursor-pointer transition-colors ${
                                    copied
                                        ? "border-primary dark:border-primary text-primary hover:text-primary dark:hover:text-primary bg-primary/10 dark:bg-primary/10"
                                        : "text-foreground hover:text-primary dark:hover:text-primary"
                                }`}
                            >
                                {copied ? (
                                    <Check className="w-5 h-5 text-primary" />
                                ) : (
                                    <Mail className="w-5 h-5" />
                                )}
                                {copied ? t.emailCopied : t.copyEmail}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
