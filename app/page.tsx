import Archive from "@/components/archive/Archive"
import Contact from "@/components/archive/Contact"
import FeatureClip from "@/components/archive/FeatureClip"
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
      <FeatureClip
        clip="kylie-trace"
        eyebrow="Case workstation · KYLIE"
        title="One file, every hop."
        copy="A Rugburn casefile in the KYLIE workstation: funding, buyer rings, exit wallets and cash-out traced on one timeline."
        label="KYLIE workstation: a Rugburn casefile traced from funding through buyers to cash-out"
        caption="KYLIE workstation, Rugburn casefile KYLIE-2026-001. Screen recording, muted."
      />
      <LaunchDesk />
      <Research />
      <Lab />
      <Engagements />
      <Archive />
      <Contact />
    </main>
  )
}
