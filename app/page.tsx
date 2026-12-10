import Archive from "@/components/archive/Archive"
import Contact from "@/components/archive/Contact"
import LaunchDesk from "@/components/archive/LaunchDesk"
import Reel from "@/components/archive/Reel"
import Research from "@/components/archive/Research"
import Systems from "@/components/archive/Systems"
import Hero from "@/components/hero/Hero"
import Engagements from "@/components/home/Engagements"
import Lab from "@/components/lab/Lab"

export default function Home() {
  return (
    <main id="main-content" className="ar-main">
      <Hero />
      <Reel />
      <Systems />
      <LaunchDesk />
      <Research />
      <Lab />
      <Engagements />
      <Archive />
      <Contact />
    </main>
  )
}
