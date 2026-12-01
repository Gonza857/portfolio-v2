import type { Language } from "@/context/language-context"

export interface EducationItem {
    id: number
    school: string
    degree: string
    period: string
    details: string
    logo: string | null
}

export const educationData: Record<Language, EducationItem[]> = {
    es: [
        {
            id: 1,
            school: "Universidad Nacional de La Matanza",
            degree: "Tecnicatura en Desarrollo Web",
            period: "2023 - 2025",
            details: "Desarrollo integral de aplicaciones web",
            logo: "/education/unlamsinfondo.svg",
        },
        {
            id: 2,
            school: "Jorge Newbery E.E.S.T. N°8",
            degree: "Técnico Electromecánico",
            period: "2015 - 2022",
            details: "Educación Secundaria Técnica",
            logo: "/education/jn8_logo.png",
        },
        {
            id: 3,
            school: "Asociación Argentina de Cultura Inglesa",
            degree: "Inglés Superior",
            period: "2021",
            details: "Inglés Superior B2",
            logo: "/education/aaci_logo.png",
        },
    ],
    en: [
        {
            id: 1,
            school: "Universidad Nacional de La Matanza",
            degree: "Associate Degree in Web Development",
            period: "2023 - 2025",
            details: "Comprehensive web application development",
            logo: "/education/unlamsinfondo.svg",
        },
        {
            id: 2,
            school: "Jorge Newbery E.E.S.T. N°8",
            degree: "Electromechanical Technician",
            period: "2015 - 2022",
            details: "Technical High School Diploma",
            logo: "/education/jn8_logo.png",
        },
        {
            id: 3,
            school: "Asociación Argentina de Cultura Inglesa",
            degree: "Advanced English",
            period: "2021",
            details: "Upper Intermediate / B2 Level",
            logo: "/education/aaci_logo.png",
        },
    ],
}
