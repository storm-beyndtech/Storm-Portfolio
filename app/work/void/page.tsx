import type { Metadata } from "next"
import CaseStudy from "@/components/case/CaseStudy"
import { caseStudies } from "@/content/case-studies"

export const metadata: Metadata = {
  title: "VŒID case study",
  description:
    "A decision layer for cross-rail money movement, where cost competes with timing, reliability, liquidity and policy.",
  alternates: { canonical: "/work/void" },
}

export default function VoidCaseStudy() {
  return <CaseStudy data={caseStudies.void} />
}
