import { Hero } from "@/components/sections/hero"
import { Experience } from "@/components/sections/experience"
import { Projects } from "@/components/sections/projects"
import { Technologies } from "@/components/sections/technologies"
import { Education } from "@/components/sections/education"
import { Certifications } from "@/components/sections/certifications"
import { Demos } from "@/components/sections/demos"
import { Footer } from "@/components/sections/footer"

export default function Home() {
    return (
        <>
            <main>
                <Hero />
                <Experience />
                <Projects />
                <Technologies />
                <Education />
                <Certifications />
                <Demos />
            </main>
            <Footer />
        </>
    )
}
