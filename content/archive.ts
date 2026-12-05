// Content for the homepage ("The Independent Systems Archive").
// Every figure, title, date and URL here is taken from the repository, the CVs
// in /public, or the project repositories. Do not add numbers that are not
// already published somewhere Storm controls.

export const cv = {
  engineering: { label: "Engineering CV", href: "/Victor_Nwachukwu_Software_Engineer.pdf" },
  investigation: { label: "Investigation CV", href: "/Victor_Nwachukwu_Investigator_CV.pdf" },
} as const

export const opening = {
  eyebrow: "Independent engineer & investigator",
  title: "On-chain investigation and engineering.",
  founder: "Founder of Rugburn and Seametry.",
  location: "Port Harcourt, Nigeria",
  reach: "Remote / Global",
} as const

// ---------------------------------------------------------------------------
// B. Selected systems
// ---------------------------------------------------------------------------

export const rugburn = {
  index: "01",
  name: "Rugburn",
  kind: "On-chain investigation infrastructure",
  url: "https://rugburn.io",
  caseStudy: "/work/rugburn",
  summary:
    "A Solana risk and forensics engine in production. A Go worker on Fly.io gathers token, deployer and funding evidence, scores it, and serves the same result to a dashboard, an API, an MCP server and Telegram and Discord bots.",
  snapshotLabel: "Production snapshot",
  snapshot: [
    { value: "31,638", label: "Scans" },
    { value: "2,479", label: "Deployer profiles" },
    { value: "723", label: "Edges" },
    { value: "2,866", label: "Alerts" },
  ],
  concerns: [
    "Funding topology reconstruction",
    "Wallet relationship analysis",
    "Temporal transaction analysis",
    "Observed behavior versus analytical inference",
    "Investigation evidence and provenance",
  ],
  facts: [
    "53-table PostgreSQL schema with append-only, hash-chained evidence",
    "Helius, Alchemy and Zan RPC failover; Helius webhooks as the hot path, Dune as the batch layer",
  ],
} as const

export const seametry = {
  index: "02",
  name: "Seametry",
  kind: "Tokenized financial infrastructure",
  url: "https://seametry.xyz",
  source: "https://github.com/BeyndtechArc/Seametry",
  evidence: "https://github.com/BeyndtechArc/Seametry/blob/main/shared/evidence/hall-demo/transcript-devnet.json",
  caseStudy: "/work/seametry",
  summary:
    "ETF-style baskets of tokenized stocks on Solana where any wallet can create and redeem. Before a stock enters a basket, a Go core reads from chain what its issuer can still do to it: freeze, pause, claw back, restrict transfers.",
  status: [
    { label: "Basket program (the Hall)", value: "Devnet" },
    { label: "Direct-wallet allocations", value: "Mainnet" },
    { label: "Audit / mainnet basket", value: "Not yet" },
  ],
  // Each diagram is labelled with what has actually been demonstrated.
  // Source: Seametry README ("Where the project actually stands") and the
  // signed devnet transcript in shared/evidence/hall-demo.
  diagrams: {
    issuance: {
      title: "Basket issuance",
      state: "Built · devnet",
      caption:
        "A wallet deposits each constituent in the exact formula quantity and the Hall strikes basket shares. No oracle and no price are involved.",
    },
    controls: {
      title: "Constituent controls",
      state: "Built · devnet",
      caption:
        "Admission reads issuer powers from the mint. A fee-on-transfer constituent, or one whose accounts start frozen, is refused at founding with the reason.",
    },
    redemption: {
      title: "Split redemption",
      state: "Built · devnet",
      caption:
        "A melt turns shares into one claim per constituent. Each claim withdraws on its own, so an issuer freeze on one stock holds that claim and nothing else.",
    },
  },
} as const

// ---------------------------------------------------------------------------
// C. Published research (X Articles on @rugburn_tm), newest first.
// Titles and dates match the CVs. The Kylie entry is title and link only.
// ---------------------------------------------------------------------------

export const research = [
  {
    id: "EVID-05",
    title: "5,961 coins from one pump.fun launch desk",
    date: "04 Dec 2026",
    dateTime: "2026-12-04",
    url: "https://x.com/rugburn_tm/status/2128889812308357446",
  },
  {
    id: "EVID-04",
    title: "The Hellbot Technique",
    date: "20 Nov 2026",
    dateTime: "2026-11-20",
    url: "https://x.com/rugburn_tm/status/2123787202471591969",
  },
  {
    id: "EVID-03",
    title: "Before Kylie Jenner's Account Promoted the Token, Fifteen Top Earners Were Already In",
    date: "31 Aug 2026",
    dateTime: "2026-08-31",
    url: "https://x.com/rugburn_tm/status/2094542058799456624",
  },
  {
    id: "EVID-02",
    title: "The Buyers Were Funded Before the Token Existed",
    date: "21 Aug 2026",
    dateTime: "2026-08-21",
    url: "https://x.com/rugburn_tm/status/2090611739431698630",
  },
  {
    id: "EVID-01",
    title: "Rugpull 102: Read the Operator, not the Token",
    date: "01 Aug 2026",
    dateTime: "2026-08-01",
    url: "https://x.com/rugburn_tm/status/2083364235153740283",
  },
] as const

// ---------------------------------------------------------------------------
// D. Methodology.
// Problem, Architecture and Implementation are taken from the repositories and
// CVs. Trade-offs, Failure modes and Limitations are left EMPTY on purpose:
// they have to come from Storm. Empty slots are not rendered on the site.
// STORM TO FILL: add short, honest bullets to each empty array.
// ---------------------------------------------------------------------------

export type Methodology = {
  id: string
  name: string
  problem: string
  architecture: readonly string[]
  implementation: readonly string[]
  verification: readonly string[]
  tradeOffs: readonly string[] // STORM TO FILL
  failureModes: readonly string[] // STORM TO FILL
  limitations: readonly string[] // STORM TO FILL
}

export const methodology: readonly Methodology[] = [
  {
    id: "rugburn",
    name: "Rugburn",
    problem:
      "New Solana tokens move faster than anyone can investigate them by hand, and bots and agents were starting to act on them with no risk check in front.",
    architecture: [
      "A Go worker gathers contract, liquidity, holder, deployer and market evidence and runs the scan.",
      "Results land in PostgreSQL, where evidence is append-only and hash-chained; scores are invalidated by events, with a TTL fallback.",
      "The dashboard, API, MCP server and Telegram and Discord bots all read the same stored result.",
    ],
    implementation: [
      "Sole engineer: Go worker, scoring, schema, Next.js dashboard, API and MCP server, bots and operations.",
      "MCP tools include pre_trade_check, monitor_position and screen_wallet.",
    ],
    verification: [
      "The v1 scoring model was discarded after it scored 0% F1 on its own calibration data.",
      "Behavioral v3.3 model: 100% precision and 78% accuracy on a hand-labeled set of 41 tokens, with a regression test for each misclassification found.",
      "Data staleness is exposed in API responses.",
    ],
    tradeOffs: [], // STORM TO FILL
    failureModes: [], // STORM TO FILL
    limitations: [], // STORM TO FILL
  },
  {
    id: "seametry",
    name: "Seametry",
    problem:
      "A tokenized stock can be frozen, paused, clawed back or restricted by its issuer. A basket of eight of them is eight instruments that eight other parties still control, and a bundle of tokens is not a creation and redemption mechanism.",
    architecture: [
      "The Hall: an Anchor program with five instructions (initialize_alloy, create, redeem, withdraw, sync). It holds no key and reads no price.",
      "One Go core (Token-2022 decoding, admission policy, Merkle receipts, exact decimal amounts) serves the mobile app, proof console and API gateway.",
      "Conformance vectors are shared by Go, Rust and a JavaScript receipt verifier, with a drift gate.",
    ],
    implementation: [
      "Solo founder: protocol, Go core, Next.js web app, Jupiter execution path and tests.",
      "Mainnet direct-wallet allocations quote, simulate and buy admitted tokenized equities through Jupiter.",
    ],
    verification: [
      "All five Hall instructions are tested in litesvm.",
      "A signed devnet run covers founding, a dividend vest, an issuer freeze, a pause, a seizure, a donation and two refused foundings.",
    ],
    tradeOffs: [], // STORM TO FILL
    failureModes: [], // STORM TO FILL
    limitations: [], // STORM TO FILL
  },
]

// ---------------------------------------------------------------------------
// E. Capabilities by domain. Only technologies named in the CVs or repos.
// ---------------------------------------------------------------------------

export const capabilities = [
  {
    domain: "Backend systems (Go, Fly.io)",
    detail: "Workers, APIs, event-driven and batch pipelines, caching, RPC failover",
    tools: "Go, Node.js, NestJS, Docker, Fly.io",
  },
  {
    domain: "On-chain systems",
    detail: "Transaction analysis, wallet graphs, token mechanics, AMM pool math",
    tools: "Solana RPC, Helius webhooks, Yellowstone gRPC, Jupiter, Dune, Token-2022",
  },
  {
    domain: "Financial infrastructure",
    detail: "Basket construction, issuer controls, redemption mechanics, pre-trade checks",
    tools: "Anchor (Rust), Chainlink and Stork data, Jupiter routing",
  },
  {
    domain: "Data and evidence",
    detail: "Append-only evidence stores, funding-graph reconstruction, holdout testing",
    tools: "PostgreSQL, Supabase, SQL",
  },
  {
    domain: "Product engineering",
    detail: "Application architecture, interaction systems, component systems",
    tools: "TypeScript, React, Next.js, React Native / Expo, Tailwind CSS",
  },
  {
    domain: "Agent tooling",
    detail: "Risk checks that agents can call before they act",
    tools: "MCP servers, x402 payments",
  },
] as const

// ---------------------------------------------------------------------------
// F. Extended archive (secondary layer).
// ---------------------------------------------------------------------------

export const archive = [
  { name: "Nakupenda", type: "Social platform · product lead", years: "Since Dec 2025", href: "/work/nakupenda" },
  { name: "Dash NG Shop", type: "Realtime commerce operations", years: "", href: "/work/dash", note: "Socket.io keeps customer, staff and admin views of inventory, orders and Paystack-verified payments in sync." },
  { name: "Rasman", type: "Music commerce", years: "", href: "/work/rasman" },
  { name: "Pearlcity", type: "Education platform", years: "2024–2025", href: "/work/pearlcity" },
] as const

export const experiments = [
  { name: "VŒID", type: "Route ranking across money rails · Go prototype", href: "/work/void" },
  { name: "Bleenk", type: "Payment concept", href: "" },
  { name: "SangoLabs", type: "Yoruba, Igbo, Hausa and Pidgin data pipeline · Go, Next.js", href: "" },
] as const
