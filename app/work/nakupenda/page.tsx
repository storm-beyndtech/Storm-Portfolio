import type { Metadata } from "next"
import CaseStudy from "@/components/case/CaseStudy"
import { caseStudies } from "@/content/case-studies"

export const metadata: Metadata = {
  title: "Nakupenda case study",
  description:
    "Interest-graph social product systems: messaging boundaries, role-aware live audio, community governance and long-form work.",
  alternates: { canonical: "/work/nakupenda" },
}

export default function NakupendaCaseStudy() {
  return <CaseStudy data={caseStudies.nakupenda} />
}
