import type { Metadata } from "next"
import CaseStudy from "@/components/case/CaseStudy"
import { caseStudies } from "@/content/case-studies"

export const metadata: Metadata = {
  title: "Rasman case study",
  description:
    "Direct music commerce from discovery and preview through payment, entitlement and controlled media delivery.",
  alternates: { canonical: "/work/rasman" },
}

export default function RasmanCaseStudy() {
  return <CaseStudy data={caseStudies.rasman} />
}
