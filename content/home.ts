// Homepage copy not already in archive.ts / investigation.ts. Every figure is
// restated from those files or the CVs; nothing new is claimed. Engagement
// descriptions are drawn from the capabilities list and the shipped systems.

export const engagements = [
  {
    id: "investigate",
    name: "Investigations",
    who: "You need to know who is behind a token, a wallet cluster or a launch, and the answer has to survive scrutiny.",
    deliverables: [
      "Funding paths traced from the first wallet to the cash-out",
      "A casefile where every figure leads back to its transactions",
      "Observed and inferred kept apart, limits written down",
    ],
    format: "Fixed-scope casefile",
    tools: "Solana RPC · Helius · Dune · SQL",
  },
  {
    id: "infrastructure",
    name: "Risk infrastructure",
    who: "Your platform acts on tokens and wallets faster than anyone can review them. Put a check in front of every action.",
    deliverables: [
      "Scan and scoring pipelines, tested on held-out data",
      "Append-only, hash-chained evidence storage",
      "Pre-trade checks over API and MCP, for bots and agents",
    ],
    format: "Build, then retainer",
    tools: "Go · PostgreSQL · MCP · Fly.io",
  },
  {
    id: "product",
    name: "Product engineering",
    who: "You are shipping financial software and need one person who can design all of it and build all of it.",
    deliverables: [
      "Flows, interface and a component system that tells the truth about state",
      "Go services, RPC failover and webhook pipelines",
      "Anchor programs with tests, and the Next.js app on top",
    ],
    format: "Contract or embedded",
    tools: "Figma · Go · Rust / Anchor · Next.js",
  },
] as const
