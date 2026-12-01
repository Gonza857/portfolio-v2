"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Download, Menu, X } from "lucide-react"
import { useLanguageStore } from "@/context/language-context"
import { profileData } from "@/data/profile"

const translations = {
    es: {
        experience: "Experiencia",
        projects: "Proyectos",
        education: "Educación",
        demos: "Demos",
        certifications: "Certificaciones",
        tech: "Tecnologías",
        cv: "Descargar CV",
        openMenu: "Abrir menú",
        closeMenu: "Cerrar menú",
    },
    en: {
        experience: "Experience",
        projects: "Projects",
        education: "Education",
        demos: "Demos",
        certifications: "Certifications",
        tech: "Technologies",
        cv: "Download CV",
        openMenu: "Open menu",
        closeMenu: "Close menu",
    },
}

export function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const { language, setLanguage } = useLanguageStore()
    const t = translations[language]

    useEffect(() => {
        document.documentElement.lang = language
    }, [language])

    const navItems = [
        { id: "experience", label: t.experience },
        { id: "projects", label: t.projects },
        { id: "education", label: t.education },
        { id: "demos", label: t.demos },
        { id: "certifications", label: t.certifications },
        { id: "technologies", label: t.tech },
    ]

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id)
        element?.scrollIntoView({ behavior: "smooth" })
        setMobileMenuOpen(false)
    }

    return (
        <nav className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-md border-b border-border z-50">
            <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                {/* Logo/Name */}
                <a
                    href="#hero"
                    onClick={(e) => {
                        e.preventDefault()
                        scrollToSection("hero")
                    }}
                    className="flex titleStyle items-center"
                >
                    <span className="text-2xl">&lt;</span>
                    <p className="text-xl text-foreground">GonzaloRamos</p>
                    <span className="text-2xl">/&gt;</span>
                </a>

                {/* Navigation Links */}
                <div className="hidden lg:flex items-center gap-1">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => scrollToSection(item.id)}
                            className="px-3 py-2 text-sm text-neutral-300 hover:text-primary transition cursor-pointer"
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                {/* Right actions */}
                <div className="flex items-center gap-2">
                    <div
                        role="group"
                        aria-label="Selector de idioma"
                        className="hidden sm:flex items-center border border-border rounded-lg p-0.5 bg-muted/60"
                    >
                        <button
                            onClick={() => setLanguage("es")}
                            className={`px-2 py-1 text-xs font-medium transition cursor-pointer rounded-md ${
                                language === "es"
                                    ? "bg-primary text-primary-foreground"
                                    : "text-neutral-400 hover:text-foreground"
                            }`}
                        >
                            ES
                        </button>
                        <button
                            onClick={() => setLanguage("en")}
                            className={`px-2 py-1 text-xs font-medium transition cursor-pointer rounded-md ${
                                language === "en"
                                    ? "bg-primary text-primary-foreground"
                                    : "text-neutral-400 hover:text-foreground"
                            }`}
                        >
                            EN
                        </button>
                    </div>

                    <Button
                        size="sm"
                        className="gap-2 flex bg-transparent hover:text-primary"
                        variant="outline"
                        asChild
                    >
                        <a href={profileData.cv[language]} download>
                            <Download className="w-4 h-4" />
                            CV
                        </a>
                    </Button>

                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
                        aria-expanded={mobileMenuOpen}
                        className="lg:hidden p-2 text-foreground cursor-pointer"
                    >
                        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {mobileMenuOpen && (
                <div className="lg:hidden bg-card/95 backdrop-blur-md border-t border-border">
                    <div className="max-w-6xl mx-auto px-4 py-4 space-y-2">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className="block w-full text-left px-3 py-2 text-sm text-neutral-300 hover:text-foreground transition hover:bg-muted rounded cursor-pointer"
                            >
                                {item.label}
                            </button>
                        ))}
                        <div className="pt-2 flex items-center justify-between gap-3">
                            <Button
                                size="sm"
                                className="gap-2 bg-transparent hover:text-primary"
                                variant="outline"
                                asChild
                            >
                                <a href={profileData.cv[language]} download>
                                    <Download className="w-4 h-4" />
                                    {t.cv}
                                </a>
                            </Button>

                            {/* Language Toggle */}
                            <div
                                role="group"
                                aria-label="Selector de idioma"
                                className="flex items-center border border-border rounded-lg p-0.5 bg-muted/60"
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
                </div>
            )}
        </nav>
    )
}
