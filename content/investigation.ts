// Published X Article for the launch desk investigation.
export const launchDeskArticleUrl = "https://x.com/rugburn_tm/status/2128889812308357446"

export const launchDesk = {
  label: "Published investigation",
  title: "One pump.fun launch desk, traced from the trade tapes.",
  summary:
    "A single launch desk created 5,961 coins. Outside wallets bought into them and, on the same trade tapes, realized a combined loss, while the desk's own trading wallets realized a gain. Every figure comes from complete trade tapes, and every wallet path is in the case file. The desk was still launching coins on 3 Dec.",
  figures: [
    { value: "5,961", label: "Coins created by the desk" },
    { value: "124,169", label: "Outside wallets" },
    { value: "-10,188.40 SOL", label: "Realized by outside wallets" },
    { value: "17", label: "Desk trading wallets" },
    { value: "+8,929.19 SOL", label: "Realized by those 17 wallets" },
  ],
  note: "Observed on-chain activity only. No claims about who is behind any wallet.",
} as const
