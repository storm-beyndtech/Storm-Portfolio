import type { Metadata } from "next"
import CaseStudy from "@/components/case/CaseStudy"
import { caseStudies } from "@/content/case-studies"

export const metadata: Metadata = {
  title: "Rugburn case study",
  description:
    "How Rugburn moved from structural token checks to funding-path tracing, evidence and machine-readable risk for Solana.",
  alternates: { canonical: "/work/rugburn" },
  openGraph: {
    title: "Rugburn · Funding-path tracing and risk infrastructure",
    description: "Evidence, confidence and explicit limits in a production Solana forensics system.",
  },
}

export default function RugburnCaseStudy() {
  return <CaseStudy data={caseStudies.rugburn} />
}
