// Case study content for /work/*. Rendered by components/case/CaseStudy.tsx in the
// archive design system. Every figure here is already published in content/archive.ts
// or in the source repositories. No private case data, and no claims about who controls a wallet.

import type { ClipId } from "./media"

export type CaseLink = { label: string; href: string; external?: boolean }

export type CaseMetric = { value: string; label: string; detail?: string; risk?: boolean }

export type CaseMedia =
  | { type: "image"; src: string; alt: string; width: number; height: number; caption: string; sizes?: string }
  | { type: "clip"; clip: ClipId; caption: string }

export type CaseBlock =
  | { kind: "lede"; text: string }
  | { kind: "prose"; paragraphs: string[] }
  | { kind: "bullets"; items: string[]; numbered?: boolean }
  | { kind: "panels"; items: { label: string; title: string; text: string }[] }
  | { kind: "note"; code: string; title: string; text: string }
  | { kind: "diagram"; label: string; nodes: { label: string; detail: string; state?: "implemented" | "planned" }[]; legend?: boolean }
  | { kind: "media"; items: CaseMedia[]; layout?: "lead" | "pair" | "stack" }
  | { kind: "ledger"; rows: { label: string; value: string; text: string }[] }
  | { kind: "table"; caption?: string; head: string[]; rows: { cells: string[] }[] }
  | { kind: "source"; text: string }

export type CaseSection = { index: string; title: string; eyebrow: string; blocks: CaseBlock[] }

export type CaseStudyData = {
  id: string
  index: string
  kind: string
  status: string
  title: string
  headline: string
  summary: string
  ownership?: string
  links: CaseLink[]
  metrics: CaseMetric[]
  sections: CaseSection[]
  next: { label: string; title: string; href: string }
}

export const caseStudies: Record<string, CaseStudyData> = {
  rugburn: {
    id: "rugburn",
    index: "01",
    kind: "On-chain investigation infrastructure",
    status: "Live product",
    title: "Rugburn",
    headline: "Disposable addresses and tokens can change. Operator behavior leaves patterns.",
    summary:
      "Risk and forensics infrastructure for Solana. A Go worker gathers token, deployer and funding evidence, scores it, and serves the same stored result to a dashboard, an API, an MCP server and Telegram and Discord bots.",
    ownership:
      "Solo: product direction, architecture, Go worker, Next.js surfaces, data systems, risk doctrine, API and MCP server, bot surfaces, operations.",
    links: [
      { label: "rugburn.io", href: "https://rugburn.io", external: true },
      { label: "MCP docs", href: "https://rugburn.io/docs/mcp", external: true },
      { label: "Published research", href: "https://x.com/rugburn_tm/status/2128889812308357446", external: true },
    ],
    metrics: [
      { value: "42,000+", label: "Scans", detail: "Production corpus" },
      { value: "2,400+", label: "Deployer profiles", detail: "Behavior and funding history" },
      { value: "700+", label: "Mapped edges", detail: "Funding relationships with provenance" },
      { value: "2,800+", label: "Alerts", detail: "API, MCP and bots", risk: true },
    ],
    sections: [
      {
        index: "01",
        title: "A token scan is not an account of the operator.",
        eyebrow: "Problem",
        blocks: [
          {
            kind: "prose",
            paragraphs: [
              "New Solana tokens move faster than anyone can investigate them by hand, and bots and agents were starting to act on them with no risk check in front.",
              "The first product inherited the usual scanner assumption: if contract, authority, liquidity and holder checks look healthy, the score should be dependable. Calibration showed the limit. Aggregate accuracy can look respectable while the failures that matter stay invisible.",
              "A launchpad, program account, fee payer, authority and funding source can all be different entities on Solana. Telling them apart is the actual work.",
            ],
          },
          {
            kind: "note",
            code: "SYS-01",
            title: "A model can be accurate and still miss the event that matters.",
            text: "Class imbalance makes aggregate accuracy flattering. Rugburn treats calibration as a reason to narrow claims, inspect failure classes, and keep the evidence visible rather than market a perfect predictor.",
          },
        ],
      },
      {
        index: "02",
        title: "Trace the funding path, then check it again.",
        eyebrow: "Method",
        blocks: [
          {
            kind: "lede",
            text: "The unit of investigation is the funding path: which wallets paid for the launch, what they did before it, and what the evidence can actually support.",
          },
          {
            kind: "bullets",
            numbered: true,
            items: [
              "Resolve the subject. Separate program infrastructure from the person or group the evidence supports.",
              "Reconstruct the funding path. Walk creator, deployer and early-buyer flows, keeping provider facts, on-chain evidence and inferred relationships distinguishable.",
              "Exclude shared rails. Exchange and provider infrastructure connects unrelated users; an edge is not coordination until it carries provenance and confidence.",
              "Check every figure against a second data source before it is published. A single provider is not a finding.",
              "Publish with the evidence and the limits attached. Missing history stays missing instead of becoming a clean zero.",
            ],
          },
          {
            kind: "note",
            code: "EVID-02",
            title: "Wrong data is quieter than no data.",
            text: "A visible degraded state creates friction. A fabricated zero creates false certainty. The system prefers a bounded non-answer over a clean lie.",
          },
        ],
      },
      {
        index: "03",
        title: "One evidence path, many surfaces.",
        eyebrow: "System architecture",
        blocks: [
          {
            kind: "diagram",
            label: "Production architecture, simplified",
            nodes: [
              { label: "Intake", detail: "Dashboard, API, MCP, bots", state: "implemented" },
              { label: "Evidence", detail: "RPC, provider and market facts", state: "implemented" },
              { label: "Funding trace", detail: "Creator and funding-path context", state: "implemented" },
              { label: "Assessment", detail: "Evidence, confidence, explicit limits", state: "implemented" },
              { label: "Persistence", detail: "PostgreSQL records and calibration data", state: "implemented" },
              { label: "Surfaces", detail: "Reports, alerts, agents, public records", state: "implemented" },
            ],
          },
          {
            kind: "prose",
            paragraphs: [
              "A Go worker on Fly.io gathers contract, liquidity, holder, deployer and market evidence and runs the scan. Results land in PostgreSQL, where evidence is append-only and hash-chained; scores are invalidated by events, with a TTL fallback.",
              "Helius, Alchemy and Zan RPC failover on the read path. Helius webhooks are the hot path, Dune the batch layer. The 53-table schema keeps the full record on the server and ships a client-safe projection to the browser.",
            ],
          },
          {
            kind: "bullets",
            items: [
              "The dashboard, API, MCP server and Telegram and Discord bots all read the same stored result.",
              "MCP tools include pre_trade_check, monitor_position and screen_wallet.",
              "Data staleness is exposed in API responses instead of being rounded away.",
            ],
          },
        ],
      },
      {
        index: "04",
        title: "Verification is a record of failures, not a badge.",
        eyebrow: "Evidence",
        blocks: [
          {
            kind: "bullets",
            items: [
              "The v1 scoring model was discarded after it scored 0% F1 on its own calibration data.",
              "Every misclassification found becomes a regression test.",
            ],
          },
          {
            kind: "note",
            code: "AUG-01",
            title: "Claims stay attached to their outcome.",
            text: "The Augury direction records selected calls before outcomes resolve and keeps the result attached, misses included. The Augur record on rugburn.io marks the sample as early and provisional.",
          },
          {
            kind: "panels",
            items: [
              {
                label: "Backtest",
                title: "v3.3 risk model, backtest on 41 tokens",
                text: "100% precision, 78% accuracy.",
              },
              {
                label: "Live record",
                title: "Augur live calls, 31% against a 28% base rate",
                text: "Pre-registered calls from the public Augur record on rugburn.io/augury, checked 10 Dec 2026.",
              },
            ],
          },
        ],
      },
      {
        index: "05",
        title: "What the system cannot claim.",
        eyebrow: "Limits",
        blocks: [
          {
            kind: "bullets",
            items: [
              "The behavioral model is calibrated on a hand-labeled set of 41 tokens. It is not a universal Solana predictor.",
              "Provider outages, immature market data and missing history degrade coverage. The interface shows that state rather than guessing.",
              "Public casefiles are redacted by design. The client-safe projection omits signatures, amounts and private threads.",
              "High-risk evidence constrains the presentation without exposing private scoring mechanics.",
            ],
          },
          {
            kind: "source",
            text: "Figures on this page are the published production snapshot in content/archive.ts. Nothing from a private case record appears here.",
          },
        ],
      },
      {
        index: "06",
        title: "The product surface.",
        eyebrow: "Media",
        blocks: [
          {
            kind: "media",
            layout: "lead",
            items: [
              {
                type: "clip",
                clip: "kylie-exit",
                caption:
                  "KYLIE workstation: a Rugburn casefile traced from funding and buyers through the exit hub, with the observables behind a cash-out wallet in view. Muted screen recording.",
              },
            ],
          },
          {
            kind: "media",
            layout: "pair",
            items: [
              {
                type: "clip",
                clip: "rugburn-containers",
                caption:
                  "Token containment map on rugburn.io/dashboard: plotted supply, score bands and casefile entry in one view. Muted screen recording.",
              },
              {
                type: "clip",
                clip: "rugburn-operators",
                caption:
                  "Operator record: rug rate, confirmed drains, taken floor and unresolved method on one deployer. Muted screen recording.",
              },
            ],
          },
          {
            kind: "media",
            layout: "lead",
            items: [
              {
                type: "image",
                src: "/case-studies/rugburn/rugburn-flyer.webp",
                alt: "Rugburn brand flyer: a black skeleton silhouette on an orange field, with the Rugburn wordmark",
                width: 2400,
                height: 1350,
                caption: "Rugburn brand flyer. Artwork, not case evidence.",
              },
            ],
          },
        ],
      },
      {
        index: "07",
        title: "Published research.",
        eyebrow: "Public work",
        blocks: [
          {
            kind: "prose",
            paragraphs: [
              "Method claims are published as articles under @rugburn_tm, each with the figures and the evidence that supports them. The launch desk investigation, 5,961 coins from one pump.fun launch desk, is the most recent.",
            ],
          },
          {
            kind: "bullets",
            items: [
              "5,961 coins from one pump.fun launch desk, 4 Dec 2026.",
              "The Hellbot Technique, 20 Nov 2026.",
              "The Buyers Were Funded Before the Token Existed, 21 Aug 2026.",
              "Rugpull 102: Read the Operator, not the Token, 1 Aug 2026.",
            ],
          },
        ],
      },
    ],
    next: { label: "Next / 02", title: "Seametry", href: "/work/seametry" },
  },

  seametry: {
    id: "seametry",
    index: "02",
    kind: "Tokenized financial infrastructure",
    status: "Devnet protocol · Mainnet allocations",
    title: "Seametry",
    headline: "A basket of stocks is not yet an ETF.",
    summary:
      "ETF-style baskets of tokenized stocks on Solana where any wallet can create and redeem. Before a stock enters a basket, a Go core reads from chain what its issuer can still do to it: freeze, pause, claw back, restrict transfers.",
    ownership:
      "Solo founder: protocol architecture, Rust and Anchor, Go evidence core, interface, execution integration and testing.",
    links: [
      { label: "seametry.xyz", href: "https://seametry.xyz", external: true },
      { label: "Source", href: "https://github.com/BeyndtechArc/Seametry", external: true },
      {
        label: "Devnet transcript",
        href: "https://github.com/BeyndtechArc/Seametry/blob/main/shared/evidence/hall-demo/transcript-devnet.json",
        external: true,
      },
    ],
    metrics: [
      { value: "DEVNET", label: "Basket program", detail: "Deployed Anchor program and signed demo transactions" },
      { value: "MAINNET", label: "Direct-wallet allocations", detail: "Tokenized equity purchases through Jupiter" },
      { value: "TOKEN-2022", label: "Issuer evidence", detail: "Authorities and admission conditions decoded" },
      { value: "GO · RUST · TS", label: "Validation", detail: "Shared conformance vectors with a drift gate" },
    ],
    sections: [
      {
        index: "01",
        title: "The ETF is a mechanism, not a shopping list.",
        eyebrow: "Problem",
        blocks: [
          {
            kind: "prose",
            paragraphs: [
              "Buying several tokenized stocks creates an allocation, not an ETF. In an ETF, primary-market creation and redemption exchange fund shares for a defined set of underlying assets, and that loop is what connects the share price to the portfolio.",
              "A tokenized stock can be frozen, paused, clawed back or restricted by its issuer. A basket of eight of them is eight instruments that eight other parties still control.",
              "Seametry is designed to make those conditions inspectable while exploring an open creation and redemption path, not to depend on issuer failures.",
            ],
          },
        ],
      },
      {
        index: "02",
        title: "Strike, Melt, claim.",
        eyebrow: "Mechanism",
        blocks: [
          {
            kind: "panels",
            items: [
              {
                label: "01 / Formula",
                title: "Exact quantities, no oracle.",
                text: "An Alloy defines the exact constituent quantities. No price oracle is needed to determine the exchange amounts.",
              },
              {
                label: "02 / Strike",
                title: "Deposit into shares.",
                text: "A wallet deposits each constituent in the formula quantity and the Hall strikes fungible Alloy shares, subject to the underlying transfer rules.",
              },
              {
                label: "03 / Melt",
                title: "Shares into claims.",
                text: "A melt turns shares into one claim per constituent, recorded separately.",
              },
              {
                label: "04 / Withdraw",
                title: "Claims leave on their own.",
                text: "Each claim withdraws independently, so an issuer freeze on one stock holds that claim and nothing else.",
              },
            ],
          },
          {
            kind: "diagram",
            label: "Creation and redemption, simplified",
            nodes: [
              { label: "Found", detail: "Admitted constituents, fixed formula", state: "implemented" },
              { label: "Strike", detail: "Deposit constituents, mint shares", state: "implemented" },
              { label: "Hold", detail: "Fungible Alloy shares", state: "implemented" },
              { label: "Melt", detail: "Shares to per-constituent claims", state: "implemented" },
              { label: "Withdraw", detail: "Independent delivery per claim", state: "implemented" },
            ],
          },
        ],
      },
      {
        index: "03",
        title: "Issuer powers are part of the instrument.",
        eyebrow: "System architecture",
        blocks: [
          {
            kind: "prose",
            paragraphs: [
              "The Hall is an Anchor program with five instructions: initialize_alloy, create, redeem, withdraw, sync. It holds no key and reads no price.",
              "Admission reads the mint: freeze authority, pause authority, permanent delegate, transfer hooks, fee configuration, default account state. A fee-on-transfer constituent, or one whose accounts start frozen, is refused at founding with the reason.",
              "One Go core handles Token-2022 decoding, admission policy, Merkle receipts and exact decimal amounts, and serves the mobile app, proof console and API gateway. Conformance vectors are shared by Go, Rust and a JavaScript receipt verifier, with a drift gate in CI.",
            ],
          },
          {
            kind: "bullets",
            items: [
              "Mainnet direct-wallet allocations quote, simulate and buy admitted tokenized equities through Jupiter.",
              "Allocations are a separate product: they do not issue Alloy shares.",
              "The public devnet transcript covers founding, a dividend vest, an issuer freeze, a pause, a seizure, a donation and two refused foundings.",
            ],
          },
          {
            kind: "media",
            layout: "stack",
            items: [
              {
                type: "clip",
                clip: "seametry-issuer",
                caption:
                  "AMZNx in the instrument register: admissibility and issuer powers read from the mint. Screen recording, 10s loop.",
              },
            ],
          },
        ],
      },
      {
        index: "04",
        title: "What has been demonstrated, and what has not.",
        eyebrow: "Verification / limits",
        blocks: [
          {
            kind: "bullets",
            items: [
              "All five Hall instructions are tested in litesvm, and the signed devnet run is reproducible from the repository.",
              "The Hall is not audited and not deployed to mainnet. There is no live Alloy secondary market.",
              "Legal review, security audit, issuer integrations and liquidity partnerships remain next steps.",
            ],
          },
          {
            kind: "source",
            text: "Status and figures here match the Seametry README and the signed devnet transcript in shared/evidence/hall-demo.",
          },
        ],
      },
      {
        index: "05",
        title: "The product surface.",
        eyebrow: "Media",
        blocks: [
          {
            kind: "media",
            layout: "lead",
            items: [
              {
                type: "clip",
                clip: "seametry-hall",
                caption: "seametry.xyz homepage, dark theme, with the Hall drawn in 3D. Screen recording.",
              },
              {
                type: "image",
                src: "/media/seametry-basket.webp",
                alt: "Seametry basket page for Defense and Autonomy",
                width: 1600,
                height: 1000,
                caption: "A published basket in the Seametry app.",
                sizes: "(min-width: 1024px) 32vw, 100vw",
              },
            ],
          },
          {
            kind: "media",
            layout: "pair",
            items: [
              {
                type: "clip",
                clip: "seametry-melt",
                caption:
                  "A basket holding: per-constituent shares and the Melt share action. Screen recording, 9s loop.",
              },
              {
                type: "clip",
                clip: "seametry-register",
                caption: "The Alloy register and recorded Alloys in the app, dark theme. Screen recording, 10s loop.",
              },
            ],
          },
          {
            kind: "media",
            layout: "stack",
            items: [
              {
                type: "clip",
                clip: "seametry-allocation",
                caption:
                  "Allocation flow: constituents selected, quote and mainnet purchase through Jupiter. Screen recording, 12s loop.",
              },
            ],
          },
        ],
      },
    ],
    next: { label: "Next / 01", title: "Rugburn", href: "/work/rugburn" },
  },

  nakupenda: {
    id: "nakupenda",
    index: "03",
    kind: "Social product systems / product design",
    status: "Product system",
    title: "Nakupenda",
    headline: "A social system where attention, access and intimacy all need boundaries.",
    summary:
      "An interest-graph social platform organized around Currents, with product-specific systems for messaging, community governance, long-form work, live audio, onboarding and creator relationships.",
    ownership: "Product design, interaction and state models, responsive UI systems, feature architecture and implementation direction.",
    links: [],
    metrics: [
      { value: "CURRENTS", label: "Interest graph", detail: "Explicit spaces shape discovery" },
      { value: "TEXTin", label: "Relationship state", detail: "Messaging with receiver-controlled boundaries" },
      { value: "WHISPERS", label: "Role-aware live audio", detail: "Host, co-host, speaker, listener" },
      { value: "CONTROL", label: "Governance", detail: "Community voting and appeal surfaces" },
    ],
    sections: [
      {
        index: "01",
        title: "The product is organized around meaning, not only popularity.",
        eyebrow: "Attention",
        blocks: [
          {
            kind: "prose",
            paragraphs: [
              "Nakupenda's product source defines Currents as an explicit interest graph. People choose the spaces they want to participate in, and those choices shape onboarding, discovery, feed context, creation and community identity.",
              "That is a design decision about attention. Recommendation should be derivable from chosen context, not hidden behind a generic popularity loop.",
            ],
          },
          {
            kind: "diagram",
            label: "Attention and participation flow",
            nodes: [
              { label: "Choose", detail: "Select up to five Currents" },
              { label: "Context", detail: "Current and subgroup shape creation" },
              { label: "Discover", detail: "Feed and explore follow explicit interests" },
              { label: "Participate", detail: "Post, blog, message, join live audio" },
              { label: "Govern", detail: "Boundaries, roles, community decisions" },
            ],
          },
        ],
      },
      {
        index: "02",
        title: "Messaging changes when the receiver controls access.",
        eyebrow: "TEXTin",
        blocks: [
          {
            kind: "lede",
            text: "TEXTin is relationship infrastructure rather than a generic message list. Conversation identity, privacy, message type and access state belong to the thread.",
          },
          {
            kind: "bullets",
            numbered: true,
            items: [
              "Boundary mode: after repeated unreplied messages, a receiver-configured boundary makes continued access explicit instead of allowing infinite social pressure.",
              "Private state: secret inbox and whisper-style messages require protected entry, hidden notification behaviour and predictable expiry.",
              "Emotional identity: the conversation can carry theme and aura state without replacing sender, receiver and message status.",
              "Capability honesty: boundary charging, AI memory and shared spaces remain active-testing areas until their backend contracts are complete.",
            ],
          },
          {
            kind: "media",
            layout: "stack",
            items: [
              {
                type: "image",
                src: "/case-studies/nakupenda/Textin-Boundary.jpg",
                alt: "Nakupenda TEXTin conversation showing a messaging boundary state",
                width: 2880,
                height: 2448,
                caption: "TEXTin boundary state. The interface makes the relationship boundary visible before the next message changes it.",
              },
            ],
          },
        ],
      },
      {
        index: "03",
        title: "Live audio is a role system, not a single screen.",
        eyebrow: "Whispers",
        blocks: [
          {
            kind: "prose",
            paragraphs: [
              "Whispers models ephemeral live rooms with explicit transitions between host, co-host, speaker and listener. The UI separates moderation, stage control, speaking requests, gifting, listener rewards and session retention.",
            ],
          },
          {
            kind: "table",
            caption: "Whispers role matrix",
            head: ["Role", "Voice", "Moderation", "Rewards", "Retention"],
            rows: [
              { cells: ["Host", "Yes", "Owns room", "Can receive", "Can end and download"] },
              { cells: ["Co-host", "Yes", "Stage support", "Can receive", "Policy-bound"] },
              { cells: ["Speaker", "On stage", "No", "Can receive", "Session-bound"] },
              { cells: ["Listener", "By request", "No", "Can gift / react", "Session-bound"] },
            ],
          },
          {
            kind: "media",
            layout: "stack",
            items: [
              {
                type: "image",
                src: "/case-studies/nakupenda/Whisper.jpg",
                alt: "Nakupenda Whisper live audio room interface",
                width: 2880,
                height: 2688,
                caption: "Whispers room. The screen is evidence of separate stage, listener, moderation and participation states.",
              },
            ],
          },
          {
            kind: "source",
            text: "The role-aware room UI is implemented. Some live payloads, gifting rules, snippet contracts and retention mechanics remain incomplete backend work.",
          },
        ],
      },
      {
        index: "04",
        title: "Governance needs an inspectable decision trail.",
        eyebrow: "Community Control",
        blocks: [
          {
            kind: "prose",
            paragraphs: [
              "Community Control gives members a structured way to review reported content, vote to keep or remove it, inspect the consensus and enter an appeal path.",
              "The product is more legible than opaque centralized moderation, but the implementation is honest about contract gaps: the queue and skip flow are not fully backed, and appeal behaviour still needs stable backend ownership.",
            ],
          },
          {
            kind: "note",
            code: "GOV-01",
            title: "Participation is not the same thing as policy completeness.",
            text: "A voting surface can make a decision inspectable, but abuse prevention, eligibility, evidence handling and appeal rules still need deterministic ownership behind the interface.",
          },
        ],
      },
      {
        index: "05",
        title: "Long-form work needs a different social contract.",
        eyebrow: "Blogs",
        blocks: [
          {
            kind: "panels",
            items: [
              {
                label: "Context",
                title: "Every blog belongs somewhere.",
                text: "Current and subgroup linkage keeps long-form work inside the interest graph rather than detaching it into a separate publishing product.",
              },
              {
                label: "Access",
                title: "Preview and entitlement are separate states.",
                text: "Readers need a clear free boundary, locked continuation and honest access state before monetization can feel fair.",
              },
              {
                label: "Reliability",
                title: "The article survives secondary failure.",
                text: "Comments or entitlement hints can degrade without preventing the main article from rendering.",
              },
              {
                label: "Direction",
                title: "Living work, not a frozen post.",
                text: "Versioning, collaboration, subscriptions and voice comments remain planned until their APIs are verified.",
              },
            ],
          },
          {
            kind: "media",
            layout: "stack",
            items: [
              {
                type: "image",
                src: "/case-studies/nakupenda/Blog-Locked.jpg",
                alt: "Nakupenda blog interface showing a locked continuation boundary",
                width: 2880,
                height: 3560,
                caption: "Blogs: preview content and full entitlement are distinct reader states.",
              },
            ],
          },
        ],
      },
      {
        index: "06",
        title: "What the work proves.",
        eyebrow: "Outcome",
        blocks: [
          {
            kind: "bullets",
            items: [
              "Attention can be modelled as explicit user context through Currents.",
              "Messaging UX improves when receiver-controlled boundaries and privacy states are first-class.",
              "Live audio requires a role matrix, realtime transitions and degraded states, not only an attractive room.",
              "Community governance needs visible consensus and appeal paths, plus honest acknowledgment of incomplete policy contracts.",
            ],
          },
          {
            kind: "source",
            text: "Claims here are limited to behaviour visible in the product source. No user, retention or growth figures are presented.",
          },
        ],
      },
    ],
    next: { label: "Next / archive", title: "Dash NG Shop", href: "/work/dash" },
  },

  dash: {
    id: "dash",
    index: "A1",
    kind: "Commerce operations / realtime system",
    status: "Archive / source audited",
    title: "Dash NG Shop",
    headline: "A storefront is only trustworthy when payment, stock and staff state agree.",
    summary:
      "Connects the customer order path to role-aware inventory and fulfilment operations, with Paystack verification and realtime updates treated as system state rather than checkout decoration.",
    ownership:
      "Full-stack commerce implementation across ordering, Paystack verification, inventory state, role-aware workflows, realtime events and operational notifications.",
    links: [],
    metrics: [
      { value: "4 ROLES", label: "Operational access", detail: "Customer, storekeeper, sales rep, admin" },
      { value: "PAYSTACK", label: "Payment verification", detail: "Reference, status and amount checked" },
      { value: "2 STATES", label: "Order truth", detail: "Payment and fulfilment tracked separately" },
      { value: "REALTIME", label: "Staff coordination", detail: "Order and inventory events" },
    ],
    sections: [
      {
        index: "01",
        title: "The hard part happens after add to cart.",
        eyebrow: "Operational problem",
        blocks: [
          {
            kind: "prose",
            paragraphs: [
              "The customer sees one purchase. The system has to reconcile product availability, payment evidence, order status, inventory movement, staff ownership and notifications without collapsing them into one optimistic success state.",
              "Each concern gets an explicit boundary. Roles control operational access, payment verification checks the expected transaction, and order status remains distinct from payment status.",
            ],
          },
        ],
      },
      {
        index: "02",
        title: "One order, several coordinated truths.",
        eyebrow: "Architecture",
        blocks: [
          {
            kind: "diagram",
            label: "Order and operations flow, simplified from source",
            nodes: [
              { label: "Cart", detail: "Validate product and requested quantity", state: "implemented" },
              { label: "Order", detail: "Fulfilment and payment state kept separate", state: "implemented" },
              { label: "Payment", detail: "Verify Paystack reference and amount", state: "implemented" },
              { label: "Inventory", detail: "Deduct stock and emit an update", state: "implemented" },
              { label: "Operations", detail: "Notify staff and surface the order", state: "implemented" },
            ],
          },
          {
            kind: "note",
            code: "PAY-01",
            title: "A payment callback is evidence, not authority by itself.",
            text: "The verification path checks the provider reference, successful status and expected amount before the order trusts the payment result.",
          },
        ],
      },
      {
        index: "03",
        title: "What this archive proves.",
        eyebrow: "Outcome",
        blocks: [
          {
            kind: "bullets",
            items: [
              "A role-aware commerce model can serve customers and operations without duplicating the underlying order truth.",
              "Inventory deductions and realtime events connect checkout to staff-facing work.",
              "Payment and fulfilment stay separately inspectable, which makes partial and failed states easier to reason about.",
            ],
          },
          {
            kind: "source",
            text: "Claims are limited to behaviour verified in the source repository. No revenue, order-volume or performance claims are inferred.",
          },
        ],
      },
    ],
    next: { label: "Next / archive", title: "Rasman", href: "/work/rasman" },
  },

  rasman: {
    id: "rasman",
    index: "A2",
    kind: "Music commerce",
    status: "Archive / source audited",
    title: "Rasman",
    headline: "Direct music commerce needs a clean line from discovery to entitlement.",
    summary:
      "A direct-to-listener publishing and commerce system that connects artist-managed releases, previews, Paystack payment state, purchase entitlement, persistent playback and controlled media delivery.",
    ownership:
      "Full-stack product implementation across publishing, catalogue UX, authentication, payments, entitlements, storage, playback and administration.",
    links: [],
    metrics: [
      { value: "PUBLISH", label: "Artist workflow", detail: "Metadata, price, media, release state" },
      { value: "WEBHOOK", label: "Payment truth", detail: "Completed and failed purchase states" },
      { value: "SIGNED", label: "Controlled delivery", detail: "Time-bounded stream and download URLs" },
      { value: "PERSISTENT", label: "Playback state", detail: "Listening survives navigation" },
    ],
    sections: [
      {
        index: "01",
        title: "The purchase is a state transition, not a button.",
        eyebrow: "System decision",
        blocks: [
          {
            kind: "lede",
            text: "A listener can discover and preview a release without access to the owned media. The product grants access only after the payment event becomes a completed purchase entitlement.",
          },
          {
            kind: "diagram",
            label: "Listener access flow, simplified from source",
            nodes: [
              { label: "Discover", detail: "Browse artist and release context", state: "implemented" },
              { label: "Preview", detail: "Listen before the purchase boundary", state: "implemented" },
              { label: "Purchase", detail: "Complete a Paystack transaction", state: "implemented" },
              { label: "Entitlement", detail: "Webhook confirms access state", state: "implemented" },
              { label: "Play / download", detail: "Signed media access follows purchase", state: "implemented" },
            ],
          },
          {
            kind: "diagram",
            label: "Artist publishing flow, simplified from source",
            nodes: [
              { label: "Upload", detail: "Add the source media", state: "implemented" },
              { label: "Metadata", detail: "Describe artist and release", state: "implemented" },
              { label: "Price", detail: "Set the purchase boundary", state: "implemented" },
              { label: "Publish", detail: "Make the release discoverable", state: "implemented" },
              { label: "Manage", detail: "Maintain catalogue and release state", state: "implemented" },
            ],
          },
        ],
      },
      {
        index: "02",
        title: "Publishing and listening share one release truth.",
        eyebrow: "Product surface",
        blocks: [
          {
            kind: "prose",
            paragraphs: [
              "The artist path covers upload, metadata, pricing, publishing and management. The listener path uses the same release context for discovery, preview, purchase, playback and download.",
              "Media delivery sits behind generated stream or download URLs after entitlement. No claim is made about label-scale rights management or commercial traction.",
            ],
          },
          {
            kind: "media",
            layout: "pair",
            items: [
              {
                type: "image",
                src: "/case-studies/rasman/Rasman-hero.webp",
                alt: "Rasman music storefront hero and discovery interface",
                width: 1600,
                height: 1139,
                caption: "Discovery establishes artist and release context before the purchase boundary.",
              },
              {
                type: "clip",
                clip: "rasman-ambient",
                caption: "Interface ambience from the Rasman storefront. Muted loop.",
              },
            ],
          },
          {
            kind: "media",
            layout: "stack",
            items: [
              {
                type: "image",
                src: "/case-studies/rasman/Rasman-ui.webp",
                alt: "Long-form view of the Rasman music publishing and commerce interface",
                width: 1800,
                height: 4795,
                caption:
                  "Discovery, catalogue, playback and artist-facing language in one system. Scroll the capture.",
              },
            ],
          },
        ],
      },
      {
        index: "03",
        title: "What this archive proves.",
        eyebrow: "Outcome",
        blocks: [
          {
            kind: "bullets",
            items: [
              "A completed payment can become a durable product entitlement rather than a transient checkout response.",
              "Signed delivery links preserve a clear access boundary around purchased media.",
              "Artist publishing and listener playback stay connected through one release model.",
            ],
          },
          {
            kind: "source",
            text: "Claims are limited to source-verified flows. No sales, listener, catalogue-size or artist-adoption figures are presented.",
          },
        ],
      },
    ],
    next: { label: "Next / archive", title: "Pearlcity", href: "/work/pearlcity" },
  },

  pearlcity: {
    id: "pearlcity",
    index: "A3",
    kind: "Education platform",
    status: "Archive / source audited",
    title: "Pearlcity",
    headline: "Course discovery works better when the commitment is visible before registration.",
    summary:
      "Practical technology courses organized into comparable paths, with duration, prerequisites, highlights, modules and projects visible before a learner enters registration.",
    ownership: "Frontend product implementation across course information architecture, responsive discovery, detailed routes and registration flow.",
    links: [],
    metrics: [
      { value: "6", label: "Detailed course paths", detail: "Defined in the current source" },
      { value: "MODULES", label: "Curriculum depth", detail: "Visible before registration" },
      { value: "PROJECTS", label: "Practical expectation", detail: "Course outcomes framed as work" },
      { value: "RESPONSIVE", label: "Discovery surface", detail: "One hierarchy across viewports" },
    ],
    sections: [
      {
        index: "01",
        title: "Make the learning commitment legible.",
        eyebrow: "Information architecture",
        blocks: [
          {
            kind: "prose",
            paragraphs: [
              "A course card can create interest, but it cannot carry the whole decision. Each course route expands the promise into duration, prerequisites, highlights, modules and project expectations.",
              "The registration flow preserves the selected course instead of forcing the learner to reconstruct context after choosing a path.",
            ],
          },
          {
            kind: "diagram",
            label: "Course decision flow, simplified from source",
            nodes: [
              { label: "Explore", detail: "Compare practical course paths" },
              { label: "Understand", detail: "Duration, prerequisites, highlights" },
              { label: "Inspect", detail: "Modules and project expectations" },
              { label: "Register", detail: "Carry the course into the form" },
            ],
          },
        ],
      },
      {
        index: "02",
        title: "A broad catalogue still needs one visual hierarchy.",
        eyebrow: "Product surface",
        blocks: [
          {
            kind: "media",
            layout: "stack",
            items: [
              {
                type: "image",
                src: "/case-studies/pearl/pearl-ui.webp",
                alt: "Long-form Pearlcity education platform interface showing course discovery and community sections",
                width: 1800,
                height: 6239,
                caption: "Course choices, programme detail and registration prompts in one responsive discovery sequence. Scroll the capture.",
              },
            ],
          },
        ],
      },
      {
        index: "03",
        title: "What this archive proves.",
        eyebrow: "Outcome",
        blocks: [
          {
            kind: "bullets",
            items: [
              "Structured course data can support comparison and detailed decision-making without duplicating page logic.",
              "Prerequisites, modules and projects make the cost of commitment clearer before registration.",
              "A responsive information hierarchy can carry a content-heavy education product across screen sizes.",
            ],
          },
          {
            kind: "source",
            text: "Claims are limited to the current frontend source. No enrolment, completion, placement or learner-outcome figures are inferred.",
          },
        ],
      },
    ],
    next: { label: "Return / index", title: "All selected work", href: "/work" },
  },

  void: {
    id: "void",
    index: "04",
    kind: "Financial decision infrastructure",
    status: "Active build",
    title: "VŒID",
    headline: "The cheapest route is not necessarily the correct route.",
    summary:
      "A decision layer for cross-rail money movement, where cost competes with timing, reliability, liquidity, operational posture, policy and confidence.",
    ownership: "Product model, deterministic Go prototype, builder and operator UX, workspace architecture and system direction.",
    links: [],
    metrics: [
      { value: "GO", label: "Deterministic evaluator", detail: "Typed route request and response" },
      { value: "RANK + FALLBACK", label: "Decision output", detail: "Winner plus ordered alternatives" },
      { value: "LIVE / MOCK", label: "Source honesty", detail: "Runtime references separated from fallback data" },
      { value: "SHADOW", label: "Execution posture", detail: "Recommendation without money movement" },
    ],
    sections: [
      {
        index: "01",
        title: "Routing is a decision problem.",
        eyebrow: "Context / stakes",
        blocks: [
          {
            kind: "prose",
            paragraphs: [
              "Cross-border and stablecoin workflows are fragmented across banks, mobile channels, treasury queues, OTC desks and digital-asset rails. Each exposes a different fee, settlement time, failure surface and operational dependency.",
              "A cost-only router hides the actual decision. A slightly cheaper path can be wrong when liquidity is thin, a provider is degraded, settlement is uncertain, or policy requires a different counterparty posture.",
            ],
          },
        ],
      },
      {
        index: "02",
        title: "Normalize the route truth before ranking it.",
        eyebrow: "System model",
        blocks: [
          {
            kind: "diagram",
            label: "Prototype decision flow",
            legend: true,
            nodes: [
              { label: "Request", detail: "Amount, corridor, mode, markup", state: "implemented" },
              { label: "Candidates", detail: "Prototype rail set", state: "implemented" },
              { label: "Normalize", detail: "Latency, fee and posture", state: "implemented" },
              { label: "Evaluate", detail: "Deterministic rank and fallbacks", state: "implemented" },
              { label: "Explain", detail: "Winner, reason, alternatives", state: "implemented" },
              { label: "Handoff", detail: "Licensed execution boundary", state: "planned" },
            ],
          },
          {
            kind: "note",
            code: "SYS-02",
            title: "The request shape is part of the product.",
            text: "Amount and corridor are not enough. A useful decision contract also carries mode, constraints, markup, policy context and the explanation the downstream operator will need.",
          },
        ],
      },
      {
        index: "03",
        title: "What remains direction, not traction.",
        eyebrow: "Boundaries",
        blocks: [
          {
            kind: "ledger",
            rows: [
              {
                label: "Provider adapters",
                value: "Planned",
                text: "Production rail availability, provider health and normalized quote contracts are not yet connected.",
              },
              {
                label: "Liquidity and reliability",
                value: "Planned",
                text: "The prototype does not ingest real corridor liquidity, settlement reliability or counterparty telemetry.",
              },
              {
                label: "Policy engine",
                value: "Direction",
                text: "Policy-aware ranking is part of the thesis, but a production rule engine is not presented as complete.",
              },
              {
                label: "Execution",
                value: "Boundary",
                text: "Any eventual transfer belongs behind licensed partners, explicit controls and an auditable handoff. VŒID is not a custodian.",
              },
            ],
          },
          {
            kind: "note",
            code: "OPS-01",
            title: "A fallback is part of the decision, not an error screen.",
            text: "Operational software should keep the next-best valid route visible before a provider fails. Recovery is designed into the normal state.",
          },
        ],
      },
      {
        index: "04",
        title: "The honest outcome is a serious prototype.",
        eyebrow: "Outcome",
        blocks: [
          {
            kind: "bullets",
            items: [
              "A tested Go route worker with deterministic ranking and fallback output.",
              "A Next.js product shell with Supabase-backed auth, workspace creation and row policies.",
              "Builder and operator surfaces built around a shared route vocabulary.",
              "Live market references that degrade into clearly labelled mock state.",
              "No invented customers, transaction volume, production providers or custody claims.",
            ],
          },
        ],
      },
    ],
    next: { label: "Return / index", title: "All selected work", href: "/work" },
  },
}

export const workIndex = [
  { index: "01", name: "Rugburn", href: "/work/rugburn", kind: "On-chain investigation infrastructure", status: "Live product", line: "Funding-path tracing, evidence and machine-readable risk for Solana." },
  { index: "02", name: "Seametry", href: "/work/seametry", kind: "Tokenized financial infrastructure", status: "Devnet protocol", line: "Creation and redemption for baskets of tokenized equities." },
  { index: "03", name: "Nakupenda", href: "/work/nakupenda", kind: "Social product systems", status: "Product system", line: "Attention, messaging boundaries, live audio and governance." },
  { index: "04", name: "VŒID", href: "/work/void", kind: "Financial decision infrastructure", status: "Active build", line: "Route ranking where cost competes with reliability and policy." },
  { index: "A1", name: "Dash NG Shop", href: "/work/dash", kind: "Commerce operations", status: "Archive", line: "Payment, stock and staff state kept as separate truths." },
  { index: "A2", name: "Rasman", href: "/work/rasman", kind: "Music commerce", status: "Archive", line: "Discovery to entitlement for direct music publishing." },
  { index: "A3", name: "Pearlcity", href: "/work/pearlcity", kind: "Education platform", status: "Archive", line: "Course discovery with the commitment visible before registration." },
] as const
