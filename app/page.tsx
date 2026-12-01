import { Hero } from "@/components/sections/hero"
import { Experience } from "@/components/sections/experience"
import { Projects } from "@/components/sections/projects"
import { Education } from "@/components/sections/education"
import { Demos } from "@/components/sections/demos"
import { Certifications } from "@/components/sections/certifications"
import { Technologies } from "@/components/sections/technologies"
import { Footer } from "@/components/sections/footer"

export default function Home() {
    return (
        <>
            <main>
                <Hero />
                <Experience />
                <Projects />
                <Education />
                <Demos />
                <Certifications />
                <Technologies />
            </main>
            <Footer />
        </>
    )
}
