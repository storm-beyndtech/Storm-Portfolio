import type { Metadata } from "next"
import CaseStudy from "@/components/case/CaseStudy"
import { caseStudies } from "@/content/case-studies"

export const metadata: Metadata = {
  title: "Seametry case study",
  description:
    "Open ETF-style creation and redemption for tokenized equities on Solana, with issuer evidence and mainnet direct-wallet allocations.",
  alternates: { canonical: "/work/seametry" },
}

export default function SeametryCaseStudy() {
  return <CaseStudy data={caseStudies.seametry} />
}
