import Archive from "@/components/archive/Archive"
import Capabilities from "@/components/archive/Capabilities"
import Contact from "@/components/archive/Contact"
import FeatureClip from "@/components/archive/FeatureClip"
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
      <Methodology />
      <Capabilities />
      <Archive />
      <Contact />
    </main>
  )
}
