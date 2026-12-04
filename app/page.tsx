import Archive from "@/components/archive/Archive"
import Capabilities from "@/components/archive/Capabilities"
import Contact from "@/components/archive/Contact"
import Methodology from "@/components/archive/Methodology"
import Opening from "@/components/archive/Opening"
import Research from "@/components/archive/Research"
import Systems from "@/components/archive/Systems"

export default function Home() {
  return (
    <main id="main-content" className="ar-main">
      <Opening />
      <Systems />
      <Research />
      <Methodology />
      <Capabilities />
      <Archive />
      <Contact />
    </main>
  )
}
