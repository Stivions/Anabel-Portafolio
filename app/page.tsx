import { Hero } from "@/components/portfolio/hero"
import { Navigation } from "@/components/portfolio/navigation"
import { Biography } from "@/components/portfolio/biography"
import { WhyThisFormat } from "@/components/portfolio/why-this-format"
import { Works } from "@/components/portfolio/works"
import { Experience } from "@/components/portfolio/experience"
import { Education } from "@/components/portfolio/education"
import { Contact } from "@/components/portfolio/contact"
import { Footer } from "@/components/portfolio/footer"
import { MusicPlayer } from "@/components/portfolio/music-player"

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <Hero />
      <Biography />
      <WhyThisFormat />
      <Works />
      <Experience />
      <Education />
      <Contact />
      <Footer />
      <MusicPlayer />
    </main>
  )
}
