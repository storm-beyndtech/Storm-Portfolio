import Archive from "@/components/archive/Archive"
import Capabilities from "@/components/archive/Capabilities"
import Contact from "@/components/archive/Contact"
import LaunchDesk from "@/components/archive/LaunchDesk"
import Methodology from "@/components/archive/Methodology"
import Opening from "@/components/archive/Opening"
import Reel from "@/components/archive/Reel"
import Research from "@/components/archive/Research"
import Systems from "@/components/archive/Systems"

export default function Home() {
  return (
    <main id="main-content" className="ar-main">
      <Opening />
      <Reel />
      <Systems />
      <LaunchDesk />
      <Research />
      <Methodology />
      <Capabilities />
      <Archive />
      <Contact />
    </main>
  )
}
