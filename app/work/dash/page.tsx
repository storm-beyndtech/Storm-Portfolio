import type { Metadata } from "next"
import CaseStudy from "@/components/case/CaseStudy"
import { caseStudies } from "@/content/case-studies"

export const metadata: Metadata = {
  title: "Dash NG Shop case study",
  description:
    "Realtime commerce operations where payment, inventory and staff state stay separate truths.",
  alternates: { canonical: "/work/dash" },
}

export default function DashCaseStudy() {
  return <CaseStudy data={caseStudies.dash} />
}
