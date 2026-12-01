import type { Language } from "@/context/language-context"

export interface CertificationItem {
    id: number
    title: string
    issuer: string
    logo: string | null
    link?: string
    date: string
}

export const certificationsData: Record<Language, CertificationItem[]> = {
    es: [
        {
            id: 1,
            title: "Carrera de Desarrollo Frontend React",
            issuer: "Coderhouse",
            logo: "/certifications/coderhouse.jpg",
            link: "https://pub.coderhouse.com/legacy-certificates/63adf19a282a65000e3e0bdc?lang=es",
            date: "2022",
        },
        {
            id: 2,
            title: "Next.js",
            issuer: "Coderhouse",
            logo: "/certifications/coderhouse.jpg",
            link: "https://pub.coderhouse.com/legacy-certificates/66e98c9378b2539e51c02cb8?lang=es",
            date: "2024",
        },
    ],
    en: [
        {
            id: 1,
            title: "React Frontend Development Career",
            issuer: "Coderhouse",
            logo: "/certifications/coderhouse.jpg",
            link: "https://pub.coderhouse.com/legacy-certificates/63adf19a282a65000e3e0bdc?lang=en",
            date: "2022",
        },
        {
            id: 2,
            title: "Next.js",
            issuer: "Coderhouse",
            logo: "/certifications/coderhouse.jpg",
            link: "https://pub.coderhouse.com/legacy-certificates/66e98c9378b2539e51c02cb8?lang=en",
            date: "2024",
        },
    ],
}
