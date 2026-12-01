import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/navbar"

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
})

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
})

export const metadata: Metadata = {
    title: "Gonzalo Ramos | Full Stack Developer",
    description:
        "Portfolio profesional de Gonzalo Ramos — Full Stack Developer con foco en desarrollo backend (Java, Spring Boot, .NET, Next.js, TypeScript).",
    openGraph: {
        title: "Gonzalo Ramos | Full Stack Developer",
        description:
            "Aplicaciones web modernas, accesibles y funcionales con foco en desarrollo backend.",
        type: "website",
        locale: "es_AR",
    },
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="es" className="dark">
            <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased w-full`}>
                <Navbar />
                {children}
            </body>
        </html>
    )
}
