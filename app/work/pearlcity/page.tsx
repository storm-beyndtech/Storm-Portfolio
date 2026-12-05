import type { Metadata } from "next"
import CaseStudy from "@/components/case/CaseStudy"
import { caseStudies } from "@/content/case-studies"

export const metadata: Metadata = {
  title: "Pearlcity case study",
  description:
    "An education platform where course commitment, prerequisites, modules and projects are visible before registration.",
  alternates: { canonical: "/work/pearlcity" },
}

export default function PearlcityCaseStudy() {
  return <CaseStudy data={caseStudies.pearlcity} />
}
